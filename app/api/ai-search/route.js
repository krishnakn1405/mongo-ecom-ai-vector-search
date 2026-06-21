import { GoogleGenAI } from "@google/genai";
import connectDB from "@/lib/db";
import Product from "@/models/Product";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

async function generateVector(text) {
    const response = await ai.models.embedContent({
        model: "gemini-embedding-001",
        contents: text,
    });

    // console.log("Embedding Response:", response);
    // console.log("Embedding Values:", response.embeddings[0].values);

    return response.embeddings[0].values;
}

export async function POST(req) {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
        return new Response(
            JSON.stringify({ error: "Missing GEMINI_API_KEY." }),
            {
                status: 500,
                headers: { "Content-Type": "application/json" }
            }
        );
    }

    // const ai = new GoogleGenAI({ apiKey });
    const { query } = await req.json();

    try {
        // Request exactly 10 comma-separated keywords from the model
        // const prompt = `Return exactly 10 short keywords separated by commas (no extra text). Convert this into product keywords: ${query}`;
        // const response = await ai.models.generateContent({
        //     model: "gemini-2.5-flash",
        //     contents: prompt
        // });

        // const raw = response.text || "";
        // const keywords = raw
        //     .split(",")
        //     .map((s) => s.trim())
        //     .filter(Boolean)
        //     .slice(0, 10);

        // if (!keywords.length) {
        //     throw new Error("AI did not return any keywords.");
        // }

        // Convert this query to embeddings
        const queryEmbedding = await generateVector(query);
        await connectDB();

        // Approch A (slower): Use AI to generate keywords and then search the database for products matching those keywords.
        // Find products with similar embeddings (this is a simple cosine similarity search)
        // const allProducts = await Product.find();
        // const productsWithSimilarity = allProducts.map((product) => {
        //     const productEmbedding = product.embedding || [];
        //     const dotProduct = queryEmbedding.reduce(
        //         (sum, value, i) => sum + value * (productEmbedding[i] || 0),
        //         0         ); 
        //     const queryMagnitude = Math.sqrt(queryEmbedding.reduce((sum, value) => sum + value * value, 0));
        //     const productMagnitude = Math.sqrt(productEmbedding.reduce((sum, value) => sum + value * value, 0));
        //     const similarity = dotProduct / (queryMagnitude * productMagnitude);
        //     return { product, similarity };
        // });
        // productsWithSimilarity.sort((a, b) => b.similarity - a.similarity);

        // // Only keep products with a similarity score above a certain threshold (e.g., 0.5)
        // const filteredProducts = productsWithSimilarity.filter((p) => p.similarity > 0.2);
        // const productsWithSimilarityFiltered = filteredProducts.length > 0 ? filteredProducts : productsWithSimilarity;
        // const topProducts = productsWithSimilarityFiltered.slice(0, 10).map((p) => p.product);
    

        // function escapeRegex(text) {
        //     return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        // }

        // const safeKeywords = keywords.map(escapeRegex);
        // const combined = safeKeywords.join("|");
        // const searchRegex = new RegExp(`(${combined})`, "i");

        // const products = await Product.find({
        //     $or: [
        //         { title: searchRegex },
        //         { description: searchRegex },
        //         { category: searchRegex }
        //     ]
        // });

        // Approach B (faster): Use MongoDB's vector serach

        // measuring the time taken for the vector search
        const startTime = Date.now();
        const results = await Product.aggregate([
            {
                $vectorSearch: {
                    index: "vector_index", // The name of the vector index created on the Product collection
                    path: "embedding", // The field in the Product collection that contains the vector embeddings
                    queryVector: queryEmbedding,      // The vector representation of the search query
                    k: 10, // Number of nearest neighbors to return
                    numCandidates: 100, // Number of candidates to consider for the search
                    limit: 10 // Limit the number of results returned
                }
            },
            {
                $project: {
                    title: 1,
                    description: 1,
                    price: 1,
                    category: 1,
                    image: 1,
                    score: { $meta: "vectorSearchScore" } // Include the similarity score in the results
                }
            }
        ]);

        const endTime = Date.now();
        // console.log("Vector Search Results:", results);
        console.log("Vector Search Time:", endTime - startTime, "ms");
        return Response.json({ results });
    } catch (err) {
        const message = err?.message || "Gemini search request failed.";
        const status = err?.status ?? 500;
        return new Response(JSON.stringify({ error: message }), {
            status,
            headers: { "Content-Type": "application/json" }
        });
    }
}
