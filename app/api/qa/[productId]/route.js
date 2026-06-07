import { NextResponse } from "next/server";
import { productsQA } from "@/app/data/products";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/utils/authOptions";

export async function GET(request, { params }) {
  try {
    const { productId } = await params;

    if (!productId) {
      return NextResponse.json(
        { success: false, message: "Product ID is required" },
        { status: 400 },
      );
    }

    //filtering Q&As related to the desired product
    const qaList = productsQA.filter((qa) => qa.productId === productId);

    return NextResponse.json({
      success: true,
      data: qaList,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Error fetching Q&A" },
      { status: 500 },
    );
  }
}

export async function POST(request, { params }) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user) {
    return NextResponse.json(
      { success: false, message: "دسترسی غیر مجاز." },
      { status: 401 },
    );
  }

  const { productId } = params;
  const body = await request.json();
  const { question, shareQA } = body;
  // if (shareQA) {
  //   return NextResponse.json({ success: true, message: "سوال شما دریافت شد." });
  // }

  const newQA = {
    id: `qa_${Date.now()}`,
    productId: productId,
    question: {
      author: `${session.user.firstName} ${session.user.lastName}`,
      date: new Date().toLocaleDateString("fa-IR"),
      text: question,
    },
    answer: null, //no response yet
    helpful: 0,
  };

  productsQA.push(newQA);
  return NextResponse.json({ success: true, data: newQA }, { status: 201 });
}
