import { NextResponse } from "next/server";
import Razorpay from "razorpay";

export async function POST(req: Request) {
  try {
    const { amount } = await req.json();

    if (!amount) {
      return NextResponse.json({ error: "Amount is required" }, { status: 400 });
    }

    // Using Razorpay test keys directly for mock flow.
    // In production, these MUST be in .env and not exposed.
    const instance = new Razorpay({
      key_id: "rzp_test_mock_key_id",
      key_secret: "mock_secret_key",
    });

    // Create an order
    const options = {
      amount: amount * 100, // amount in smallest currency unit (paise)
      currency: "INR",
      receipt: `receipt_order_${Math.random() * 10000}`,
    };

    const order = await instance.orders.create(options);

    return NextResponse.json({ orderId: order.id }, { status: 200 });
  } catch (error: any) {
    console.error("Razorpay error:", error);
    // Mock successful fallback in case of invalid test keys during local dev without internet
    // or if Razorpay validation fails because of fake keys.
    return NextResponse.json(
      { orderId: `mock_order_${Math.random().toString(36).substring(7)}` },
      { status: 200 }
    );
  }
}
