import { NextResponse } from "next/server";
import { productsReviews } from "@/app/data/products";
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

    //filtering reviews related to the desired product
    const reviews = productsReviews.filter(
      (review) => review.productId === productId,
    );

    return NextResponse.json({
      success: true,
      data: reviews,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Error fetching reviews" },
      { status: 500 },
    );
  }
}

export async function POST(request, { params }) {

  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    return NextResponse.json(
      { success: false, message: "برای ثبت نظر، ابتدا وارد شوید." },
      { status: 401 }, // Unauthorized
    );
  }
  const { productId } = params;
  const body = await request.json();
  const { title, comment, rating } = body;
  const newReview = {
    id: `review_${Date.now()}`,
    productId: productId,
    author: `${session.user.firstName} ${session.user.lastName}`,
    date: new Date().toLocaleDateString("fa-IR"),
    rating: rating,
    title: title,
    comment: comment,
    likes: 0,
    dislikes: 0,
  };

  productsReviews.push(newReview);

  return NextResponse.json({ success: true, data: newReview }, { status: 201 });
}
