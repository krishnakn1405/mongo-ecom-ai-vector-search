import connectDB from "@/lib/db";
import Order from "@/models/Order";

export async function POST(request) {
  try {
    const body = await request.json();
    const { customerName, societyBlock, flatNumber, contactNumber, items, totalAmount } = body;

    if (!customerName || !societyBlock || !flatNumber || !contactNumber) {
      return Response.json({ message: "Please fill in all shipping details." }, { status: 400 });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return Response.json({ message: "Cart is empty." }, { status: 400 });
    }

    await connectDB();

    const order = await Order.create({
      customerName,
      societyBlock,
      flatNumber,
      contactNumber,
      items,
      totalAmount,
    });

    return Response.json({ message: "Order placed successfully.", orderId: order._id }, { status: 201 });
  } catch (error) {
    console.error("Order creation failed:", error);
    return Response.json({ message: "Failed to place order." }, { status: 500 });
  }
}