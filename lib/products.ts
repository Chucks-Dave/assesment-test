import { cache } from "react";
import type {
  ProductCategory,
  ProductDetail,
  ProductFilters,
  ProductListItem,
  ProductSearchParams,
} from "@/types/product";
import { fetchDummyJson } from "./dummyjson";

export const PRODUCTS_BATCH_SIZE = 24;

const CATALOG_REVALIDATE_SECONDS = 60 * 60;
const CATEGORY_REVALIDATE_SECONDS = 60 * 60 * 24;
const CATALOG_SELECT_FIELDS = encodeURIComponent(
  [
    "id",
    "title",
    "category",
    "price",
    "rating",
    "brand",
    "stock",
    "thumbnail",
    "discountPercentage",
    "availabilityStatus",
  ].join(","),
);

type CatalogResponse = {
  products: ProductListItem[];
  total: number;
  skip: number;
  limit: number;
};

type SingleParamValue = string | string[] | undefined;

function getSingleParamValue(value: SingleParamValue) {
  if (Array.isArray(value)) {
    return value[0] || "";
  }

  return value || "";
}

export const getCatalogProducts = cache(async () => {
  const response = await fetchDummyJson<CatalogResponse>(
    `/products?limit=0&select=${CATALOG_SELECT_FIELDS}`,
    {
      cache: "force-cache",
      next: {
        revalidate: CATALOG_REVALIDATE_SECONDS,
        tags: ["catalog-products"],
      },
    },
  );

  return response.products;
});

export const getProductCategories = cache(async () => {
  return fetchDummyJson<ProductCategory[]>("/products/categories", {
    cache: "force-cache",
    next: {
      revalidate: CATEGORY_REVALIDATE_SECONDS,
      tags: ["product-categories"],
    },
  });
});

export const getProductById = cache(async (id: number) => {
  return fetchDummyJson<ProductDetail>(`/products/${id}`, {
    cache: "force-cache",
    next: {
      revalidate: CATALOG_REVALIDATE_SECONDS,
      tags: [`product:${id}`],
    },
  });
});

export function parseProductFilters(
  searchParams: ProductSearchParams,
  validCategories: string[],
): ProductFilters {
  const query = getSingleParamValue(searchParams.q).trim().slice(0, 80);
  const pageValue = Number(getSingleParamValue(searchParams.page));
  const rawCategory = getSingleParamValue(searchParams.category);
  const category = validCategories.includes(rawCategory) ? rawCategory : "";

  return {
    query,
    category,
    page: Number.isFinite(pageValue) && pageValue > 0 ? Math.floor(pageValue) : 1,
  };
}

export function filterProducts(
  products: ProductListItem[],
  filters: ProductFilters,
) {
  const normalizedQuery = filters.query.trim().toLowerCase();

  return products.filter((product) => {
    const categoryMatches =
      filters.category === "" || product.category === filters.category;

    if (!categoryMatches) {
      return false;
    }

    if (normalizedQuery === "") {
      return true;
    }

    const searchableText = [product.title, product.brand, product.category]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

export function parseProductId(value: string) {
  const id = Number(value);

  if (!Number.isInteger(id) || id < 1) {
    return null;
  }

  return id;
}
