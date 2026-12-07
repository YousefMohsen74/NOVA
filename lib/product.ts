import { Product } from "./types";

const base_url = process.env.BACKEND_BASE_URL;

export type GetProductsParams = {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  subcategory?: string;
  type?: string;
  featured?: string | boolean;
  newArrival?: string | boolean;
  stock?: string;
  sort?: string;
  onSale?: boolean;
  maxPrice?: number;
  color?: string;
  size?: string;
  inStock?: boolean;
};

export async function addProduct(formData: FormData) {
  try {
    const response = await fetch(`${base_url}products`, {
      method: "POST",
      body: formData, // multipart — no Content-Type header, no JSON.stringify
    });

    const result = await response.json();

    if (!response.ok || result.status === "fail" || result.status === "error") {
      return {
        success: false,
        error: result.message || "Failed to create product.",
      };
    }

    return { success: true, product: result.data?.product };
  } catch (error: unknown) {
    console.error("Add Product API Error:", error);
    if (error instanceof TypeError && error.message.includes("fetch")) {
      return {
        success: false,
        error: "Network error: Unable to connect to the server.",
      };
    }
    return {
      success: false,
      error: "An unexpected error occurred. Please try again.",
    };
  }
}

export async function getProductStats() {
  const res = await fetch(`${base_url}products/stats`, { cache: "no-store" });
  const result = await res.json();
  return result.data;
}

export async function getProducts(params: GetProductsParams = {}) {
  if (!base_url) {
    throw new Error("BACKEND_BASE_URL is not defined");
  }

  const searchParams = new URLSearchParams();

  if (params.page) searchParams.set("page", String(params.page));
  if (params.limit) searchParams.set("limit", String(params.limit));
  if (params.search) searchParams.set("search", params.search);
  if (params.category) searchParams.set("category", params.category);
  if (params.subcategory) searchParams.set("subcategory", params.subcategory);
  if (params.type) searchParams.set("type", params.type);
  if (params.featured !== undefined)
    searchParams.set("featured", String(params.featured));
  if (params.newArrival !== undefined)
    searchParams.set("newArrival", String(params.newArrival));
  if (params.stock) searchParams.set("stock", params.stock);
  if (params.sort) searchParams.set("sort", params.sort);
  if (params.onSale) searchParams.set("onSale", "true");
  if (params.maxPrice !== undefined)
    searchParams.set("maxPrice", String(params.maxPrice));
  if (params.color) searchParams.set("color", params.color);
  if (params.size) searchParams.set("size", params.size);
  if (params.inStock) searchParams.set("inStock", "true");

  try {
    const response = await fetch(
      `${base_url}products?${searchParams.toString()}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-store", // admin dashboard → always fresh data
      },
    );

    const result = await response.json();

    if (!response.ok || result.status === "fail" || result.status === "error") {
      throw new Error(result.message || "Failed to fetch products");
    }

    return {
      products: result.data?.products || [],
      pagination: result.pagination || {
        page: 1,
        limit: 10,
        totalProducts: 0,
        totalPages: 1,
        hasNextPage: false,
        hasPrevPage: false,
      },
    };
  } catch (error) {
    console.error("Get Products Error:", error);

    return {
      products: [],
      pagination: {
        page: 1,
        limit: 10,
        totalProducts: 0,
        totalPages: 1,
        hasNextPage: false,
        hasPrevPage: false,
      },
    };
  }
}

export async function updateProduct(id: string, formData: FormData) {
  try {
    const response = await fetch(`${base_url}products/${id}`, {
      method: "PATCH",
      body: formData,
    });

    const result = await response.json();

    if (!response.ok || result.status === "fail" || result.status === "error") {
      return {
        success: false,
        error: result.message || "Failed to update product.",
      };
    }

    return { success: true, product: result.data?.product };
  } catch (error: unknown) {
    console.error("Add Product API Error:", error);
    if (error instanceof TypeError && error.message.includes("fetch")) {
      return {
        success: false,
        error: "Network error: Unable to connect to the server.",
      };
    }
    return {
      success: false,
      error: "An unexpected error occurred. Please try again.",
    };
  }
}
