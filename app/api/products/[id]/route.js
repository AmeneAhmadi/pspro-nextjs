import { NextResponse } from "next/server";
import { products as allProducts } from "@/app/data/products";

export async function GET(request, { params }) {
  try {
    //get id from URL parameters
    const { id } = await params;

    //find product based on id
    const product = allProducts.find((p) => p.id === id);

    // if product not found, return 404 error
    if (!product) {
      return NextResponse.json(
        { success: false, message: "محصولی با این شناسه یافت نشد." },
        { status: 404 },
      );
    }

    //get related products list and add to product item
    let populatedRelatedProducts = [];
    if (product.relatedProducts && product.relatedProducts.length > 0) {
      populatedRelatedProducts = product.relatedProducts
        .map((relatedId) => allProducts.find((p) => p.id === relatedId))
        .filter(Boolean); // delete not founded items
    }
    const productWithRelated = {
      ...product,
      relatedProducts: populatedRelatedProducts,
    };

    //network delay simulation
    await new Promise((resolve) => setTimeout(resolve, 200));

    //product is found
    return NextResponse.json({
      success: true,
      product: productWithRelated,
    });
  } catch (error) {
    //unexpected error in server
    console.error("Error fetching single product:", error);
    return NextResponse.json(
      { success: false, message: "خطا در پردازش درخواست" },
      { status: 500 },
    );
  }
}
