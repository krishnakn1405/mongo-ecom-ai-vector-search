import { GoogleGenAI } from "@google/genai";
import connectDB from "@/lib/db";
import Product from "@/models/Product";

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

    const ai = new GoogleGenAI({ apiKey });
    const { query } = await req.json();

    try {
        // Request exactly 10 comma-separated keywords from the model
        const prompt = `Return exactly 10 short keywords separated by commas (no extra text). Convert this into product keywords: ${query}`;
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt
        });

        const raw = response.text || "";
        const keywords = raw
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
            .slice(0, 10);

        if (!keywords.length) {
            throw new Error("AI did not return any keywords.");
        }

        await connectDB();

        function escapeRegex(text) {
            return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        }

        const safeKeywords = keywords.map(escapeRegex);
        const combined = safeKeywords.join("|");
        const searchRegex = new RegExp(`(${combined})`, "i");

        const products = await Product.find({
            $or: [
                { title: searchRegex },
                { description: searchRegex },
                { category: searchRegex }
            ]
        });

        return new Response(JSON.stringify({ products, keywords }), {
            status: 200,
            headers: { "Content-Type": "application/json" }
        });
    } catch (err) {
        const message = err?.message || "Gemini search request failed.";
        const status = err?.status ?? 500;
        return new Response(JSON.stringify({ error: message }), {
            status,
            headers: { "Content-Type": "application/json" }
        });
    }
}
