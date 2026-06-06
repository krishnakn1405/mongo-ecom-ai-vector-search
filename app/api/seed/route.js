import connectDB from "@/lib/db";

import Product from "@/models/Product";

export async function GET() {
    await connectDB();
    const products = await Product.find();
    await Product.deleteMany();

    await Product.insertMany(
        [
            {
                title: "Blue Sneakers",
                description: "High-quality blue sneakers with a comfortable fit.",
                price: 59.99,
                category: "Footwear",
                image: "https://picsum.photos/500/300?random=1"
            },
            {
                title: "Red T-Shirt",
                description: "A classic red cotton T-shirt, perfect for everyday wear.",
                price: 19.99,
                category: "Apparel",
                image: "https://picsum.photos/500/300?random=2"
            },
            {
                title: "Black Hoodie",
                description: "Warm and stylish hoodie made from premium fleece.",
                price: 39.99,
                category: "Apparel",
                image: "https://picsum.photos/500/300?random=3"
            },
            {
                title: "Leather Wallet",
                description: "Compact genuine leather wallet with multiple card slots.",
                price: 29.99,
                category: "Accessories",
                image: "https://picsum.photos/500/300?random=4"
            },
            {
                title: "Wireless Earbuds",
                description: "Noise-isolating earbuds with long battery life.",
                price: 79.99,
                category: "Electronics",
                image: "https://picsum.photos/500/300?random=5"
            },
            {
                title: "Smart Watch",
                description: "Track fitness, notifications, and daily activity.",
                price: 129.99,
                category: "Electronics",
                image: "https://picsum.photos/500/300?random=6"
            },
            {
                title: "Gray Joggers",
                description: "Comfortable joggers ideal for workouts and lounging.",
                price: 34.99,
                category: "Apparel",
                image: "https://picsum.photos/500/300?random=7"
            },
            {
                title: "Travel Backpack",
                description: "Spacious backpack with laptop compartment.",
                price: 49.99,
                category: "Bags",
                image: "https://picsum.photos/500/300?random=8"
            },
            {
                title: "Sunglasses",
                description: "UV-protected sunglasses with a modern frame.",
                price: 24.99,
                category: "Accessories",
                image: "https://picsum.photos/500/300?random=9"
            },
            {
                title: "Bluetooth Speaker",
                description: "Portable speaker with rich sound and deep bass.",
                price: 69.99,
                category: "Electronics",
                image: "https://picsum.photos/500/300?random=10"
            },
            {
                title: "White Running Shoes",
                description: "Lightweight running shoes for everyday training.",
                price: 74.99,
                category: "Footwear",
                image: "https://picsum.photos/500/300?random=11"
            },
            {
                title: "Denim Jacket",
                description: "Classic denim jacket with durable stitching.",
                price: 54.99,
                category: "Apparel",
                image: "https://picsum.photos/500/300?random=12"
            },
            {
                title: "Coffee Mug",
                description: "Ceramic mug perfect for coffee, tea, or hot chocolate.",
                price: 12.99,
                category: "Home",
                image: "https://picsum.photos/500/300?random=13"
            },
            {
                title: "Desk Lamp",
                description: "Adjustable LED lamp with brightness controls.",
                price: 27.99,
                category: "Home",
                image: "https://picsum.photos/500/300?random=14"
            },
            {
                title: "Gaming Mouse",
                description: "High-precision mouse with customizable buttons.",
                price: 44.99,
                category: "Electronics",
                image: "https://picsum.photos/500/300?random=15"
            },
            {
                title: "Mechanical Keyboard",
                description: "Responsive mechanical keys with RGB lighting.",
                price: 89.99,
                category: "Electronics",
                image: "https://picsum.photos/500/300?random=16"
            },
            {
                title: "Yoga Mat",
                description: "Non-slip yoga mat for fitness and stretching.",
                price: 22.99,
                category: "Fitness",
                image: "https://picsum.photos/500/300?random=17"
            },
            {
                title: "Water Bottle",
                description: "Insulated stainless steel bottle keeps drinks cold.",
                price: 18.99,
                category: "Fitness",
                image: "https://picsum.photos/500/300?random=18"
            },
            {
                title: "Baseball Cap",
                description: "Adjustable cap with breathable fabric.",
                price: 16.99,
                category: "Accessories",
                image: "https://picsum.photos/500/300?random=19"
            },
            {
                title: "Winter Beanie",
                description: "Soft knit beanie for cold-weather comfort.",
                price: 14.99,
                category: "Accessories",
                image: "https://picsum.photos/500/300?random=20"
            },
            {
                title: "Laptop Sleeve",
                description: "Protective sleeve compatible with most laptops.",
                price: 21.99,
                category: "Accessories",
                image: "https://picsum.photos/500/300?random=21"
            },
            {
                title: "Portable Charger",
                description: "Fast-charging power bank with USB-C support.",
                price: 32.99,
                category: "Electronics",
                image: "https://picsum.photos/500/300?random=22"
            },
            {
                title: "Wireless Charger",
                description: "Convenient wireless charging pad for smartphones.",
                price: 25.99,
                category: "Electronics",
                image: "https://picsum.photos/500/300?random=23"
            },
            {
                title: "Canvas Tote Bag",
                description: "Reusable tote bag for shopping and daily use.",
                price: 17.99,
                category: "Bags",
                image: "https://picsum.photos/500/300?random=24"
            },
            {
                title: "Formal Shirt",
                description: "Slim-fit formal shirt suitable for office wear.",
                price: 36.99,
                category: "Apparel",
                image: "https://picsum.photos/500/300?random=25"
            },
            {
                title: "Chino Pants",
                description: "Versatile chino pants with a tailored fit.",
                price: 41.99,
                category: "Apparel",
                image: "https://picsum.photos/500/300?random=26"
            },
            {
                title: "Running Shorts",
                description: "Breathable athletic shorts designed for performance.",
                price: 23.99,
                category: "Apparel",
                image: "https://picsum.photos/500/300?random=27"
            },
            {
                title: "Sports Socks",
                description: "Cushioned socks for sports and everyday wear.",
                price: 9.99,
                category: "Footwear",
                image: "https://picsum.photos/500/300?random=28"
            },
            {
                title: "Hiking Boots",
                description: "Durable boots built for outdoor adventures.",
                price: 99.99,
                category: "Footwear",
                image: "https://picsum.photos/500/300?random=29"
            },
            {
                title: "Action Camera",
                description: "Capture adventures in high-definition video.",
                price: 149.99,
                category: "Electronics",
                image: "https://picsum.photos/500/300?random=30"
            },
            {
                title: "Tripod Stand",
                description: "Lightweight tripod for cameras and smartphones.",
                price: 28.99,
                category: "Electronics",
                image: "https://picsum.photos/500/300?random=31"
            },
            {
                title: "Cookware Set",
                description: "Non-stick cookware set for everyday cooking.",
                price: 89.99,
                category: "Home",
                image: "https://picsum.photos/500/300?random=32"
            },
            {
                title: "Throw Pillow",
                description: "Decorative pillow that adds comfort and style.",
                price: 15.99,
                category: "Home",
                image: "https://picsum.photos/500/300?random=33"
            },
            {
                title: "Bedside Alarm Clock",
                description: "Digital clock with easy-to-read display.",
                price: 19.99,
                category: "Home",
                image: "https://picsum.photos/500/300?random=34"
            },
            {
                title: "Resistance Bands",
                description: "Set of resistance bands for strength training.",
                price: 26.99,
                category: "Fitness",
                image: "https://picsum.photos/500/300?random=35"
            },
            {
                title: "Dumbbell Set",
                description: "Adjustable dumbbells for home workouts.",
                price: 119.99,
                category: "Fitness",
                image: "https://picsum.photos/500/300?random=36"
            },
            {
                title: "Protein Shaker",
                description: "Leak-proof shaker bottle for protein drinks.",
                price: 11.99,
                category: "Fitness",
                image: "https://picsum.photos/500/300?random=37"
            },
            {
                title: "Notebook Journal",
                description: "Hardcover journal with premium-quality paper.",
                price: 13.99,
                category: "Office",
                image: "https://picsum.photos/500/300?random=38"
            },
            {
                title: "Ballpoint Pen Set",
                description: "Smooth-writing pens suitable for daily use.",
                price: 8.99,
                category: "Office",
                image: "https://picsum.photos/500/300?random=39"
            },
            {
                title: "Office Chair",
                description: "Ergonomic office chair with lumbar support.",
                price: 199.99,
                category: "Furniture",
                image: "https://picsum.photos/500/300?random=40"
            },
            {
                title: "Men's Lightweight Breathable Blue Running Sneakers for Walking, Gym Workouts and Daily Casual Wear",
                description: "Premium blue running sneakers featuring lightweight construction, breathable mesh upper, cushioned sole, anti-slip rubber outsole, comfortable fit, sports shoes for men, gym shoes, jogging shoes, walking shoes and everyday casual footwear.",
                price: 64.99,
                category: "Footwear",
                image: "https://picsum.photos/500/300?random=41"
            },
            {
                title: "Women's Oversized Cotton Red Graphic T-Shirt for Casual Streetwear and Summer Fashion",
                description: "Soft cotton oversized t-shirt designed for women, casual streetwear clothing, summer fashion top, breathable fabric, relaxed fit, stylish graphic tee, comfortable everyday apparel suitable for travel, shopping and daily wear.",
                price: 24.99,
                category: "Apparel",
                image: "https://picsum.photos/500/300?random=42"
            },
            {
                title: "Wireless Bluetooth Noise Cancelling Earbuds with Deep Bass and Long Battery Life",
                description: "Bluetooth wireless earbuds with noise cancellation, crystal clear audio, deep bass sound, touch controls, fast charging case, sports earphones, workout headphones, premium music listening experience for Android and iPhone users.",
                price: 89.99,
                category: "Electronics",
                image: "https://picsum.photos/500/300?random=43"
            },
            {
                title: "Ergonomic Adjustable Office Chair with Lumbar Support for Home Office and Gaming Setup",
                description: "Comfortable ergonomic office chair featuring adjustable height, lumbar support, breathable mesh backrest, swivel wheels, executive desk chair for work from home, study room furniture and professional office environments.",
                price: 219.99,
                category: "Furniture",
                image: "https://picsum.photos/500/300?random=44"
            },
            {
                title: "Professional Mechanical RGB Gaming Keyboard with Hot Swappable Switches and Backlit Keys",
                description: "Mechanical gaming keyboard with RGB lighting, hot swappable switches, anti-ghosting keys, wired keyboard for PC gamers, programmers and office users seeking fast typing performance and customizable lighting effects.",
                price: 99.99,
                category: "Electronics",
                image: "https://picsum.photos/500/300?random=45"
            },
            {
                title: "Large Capacity Water Resistant Travel Backpack with Laptop Compartment and USB Charging Port",
                description: "Travel backpack with laptop sleeve, USB charging port, water resistant material, spacious storage compartments, business backpack, college backpack, carry-on travel bag suitable for students and professionals.",
                price: 59.99,
                category: "Bags",
                image: "https://picsum.photos/500/300?random=46"
            },
            {
                title: "Adjustable Dumbbell Set for Strength Training Home Gym Fitness and Muscle Building Workouts",
                description: "Adjustable dumbbell set designed for strength training, weight lifting, muscle building, home gym workouts, fitness exercises, bodybuilding equipment, compact design with durable steel construction.",
                price: 129.99,
                category: "Fitness",
                image: "https://picsum.photos/500/300?random=47"
            },
            {
                title: "Premium Genuine Leather Wallet for Men with RFID Blocking and Multiple Card Slots",
                description: "Luxury genuine leather wallet featuring RFID protection, slim design, multiple card slots, cash compartment, durable craftsmanship, men's fashion accessory suitable for business and everyday use.",
                price: 34.99,
                category: "Accessories",
                image: "https://picsum.photos/500/300?random=48"
            },
            {
                title: "Smart Fitness Watch with Heart Rate Monitor Sleep Tracking and Bluetooth Calling Features",
                description: "Advanced fitness smartwatch with heart rate monitoring, sleep tracking, Bluetooth calling, activity tracker, calorie counter, waterproof design, fitness companion for Android and iOS smartphones.",
                price: 149.99,
                category: "Electronics",
                image: "https://picsum.photos/500/300?random=49"
            },
            {
                title: "Non Stick Cookware Set Including Frying Pan Saucepan and Cooking Utensils for Modern Kitchens",
                description: "Complete non-stick cookware set with frying pan, saucepan, kitchen utensils, induction compatible cookware, durable cooking essentials, easy cleaning kitchen accessories for home chefs and families.",
                price: 94.99,
                category: "Home",
                image: "https://picsum.photos/500/300?random=50"
            }
        ]
    );

    return Response.json({ message: "Database seeded successfully" });
}