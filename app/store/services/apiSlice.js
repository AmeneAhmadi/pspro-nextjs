import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import API_BASE_URL from "@/app/config/api";

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: API_BASE_URL, credentials: "include" }),
  tagTypes: ["Review", "QA"],
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: (params) => {
        const queryParams = new URLSearchParams(params);
        return `/products?${queryParams.toString()}`;
      },
    }),
    getProductById: builder.query({
      query: (id) => `/products/${id}`,
    }),

    //new endpoint for reviews
    getReviewsByProductId: builder.query({
      query: (productId) => `/reviews/${productId}`,
      providesTags: (result, error, productId) => [
        { type: "Review", id: productId },
      ],
    }),

    //new mutation for adding reviews
    addReview: builder.mutation({
      query: ({ productId, reviewData }) => ({
        url: `reviews/${productId}`,
        method: "POST",
        body: reviewData,
      }),
      invalidatesTags: (result, error, arg) => [
        { type: "Review", id: arg.productId },
      ],
    }),

    //new endpoint for Q&As
    getQAByProductId: builder.query({
      query: (productId) => `/qa/${productId}`,
      providesTags: (result, error, productId) => [
        { type: "QA", id: productId },
      ],
    }),
    //new mutation for adding qa
    addQA: builder.mutation({
      query: ({ productId, qaData }) => ({
        url: `/qa/${productId}`,
        method: "POST",
        body: qaData,
      }),
      invalidatesTags: (result, error, arg) => [
        { type: "QA", id: arg.productId },
      ],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useGetReviewsByProductIdQuery,
  useAddReviewMutation,
  useGetQAByProductIdQuery,
  useAddQAMutation,
} = apiSlice;
