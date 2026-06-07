import { NextResponse } from "next/server";

import { products as allProducts } from "@/app/data/products";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    //read parameters from URL
    const sortBy = searchParams.get("sortBy");
    const order = searchParams.get("order") || "desc";
    const limit = parseInt(searchParams.get("limit")) || null;
    const hasDiscount = searchParams.get("hasDiscount") === "true";
    const singleCategorySlug = searchParams.get("categorySlug");
    const multipleCategorySlugs = searchParams.get("categorySlugs");
    //parameters for search
    const q = searchParams.get("q");
    const searchInDesc = searchParams.get("searchInDesc") === "true";

    let filteredProducts = [...allProducts];

    //filtering
    //filtering based on search text
    if (q) {
      const searchTerm = q.toLowerCase();
      filteredProducts = filteredProducts.filter((product) => {
        const titleMatch =
          product.titleFa?.toLowerCase().includes(searchTerm) ||
          product.titleEn?.toLowerCase().includes(searchTerm);

        const descriptionMatch =
          searchInDesc &&
          product.description?.toLowerCase().includes(searchTerm);

        return titleMatch || descriptionMatch;
      });
    }

    //filtering based on category
    if (multipleCategorySlugs) {
      const slugsArray = multipleCategorySlugs.split(",");
      filteredProducts = filteredProducts.filter((p) =>
        slugsArray.includes(p.categorySlug),
      );
    } else if (singleCategorySlug) {
      filteredProducts = filteredProducts.filter(
        (p) => p.categorySlug === singleCategorySlug,
      );
    }

    //filtering based on discount
    if (hasDiscount) {
      filteredProducts = filteredProducts.filter((p) => p.discount > 0);
    }

    //sorting
    if (sortBy) {
      filteredProducts.sort((a, b) => {
        let valA, valB;
        if (sortBy === "createdAt") {
          valA = new Date(a.createdAt);
          valB = new Date(b.createdAt);
        } else if (sortBy === "salesCount") {
          valA = a.stats?.salesCount || 0;
          valB = b.stats?.salesCount || 0;
        } else {
          valA = a[sortBy];
          valB = b[sortBy];
        }

        return order === "asc" ? valA - valB : valB - valA;
      });
    }

    //slice
    const finalProducts = limit
      ? filteredProducts.slice(0, limit)
      : filteredProducts;

    //network delay simulation
    await new Promise((resolve) => setTimeout(resolve, 500));

    return NextResponse.json({
      success: true,
      data: finalProducts,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "خطا در دریافت محصولات" },
      { status: 500 },
    );
  }
}
