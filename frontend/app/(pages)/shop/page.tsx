import type { Metadata } from "next";

import { getProducts } from "@/actions/product.actions";
import { getCollections } from "@/actions/collection.actions";

import ShopClient from "./components/shop-client";

const PRODUCTS_PER_PAGE = 10;

interface ShopPageProps {
  searchParams: Promise<{
    page?: string;
    collections?: string;
    availability?: string;
    minPrice?: string;
    maxPrice?: string;
    sort?: "default" | "price-asc" | "price-desc";
  }>;
}

const parsePage = (value?: string) =>
  Math.max(1, Math.floor(Number(value)) || 1);

const parsePrice = (value?: string) => {
  if (!value) return undefined;
  const price = Number(value);
  return Number.isFinite(price) && price >= 0 ? price : undefined;
};

export async function generateMetadata({
  searchParams,
}: ShopPageProps): Promise<Metadata> {
  const params = await searchParams;
  const page = parsePage(params.page);

  const isFiltered = Boolean(
    params.collections ||
      params.availability ||
      params.minPrice ||
      params.maxPrice ||
      (params.sort && params.sort !== "default"),
  );

  return {
    alternates: {
      canonical: !isFiltered && page > 1 ? `/shop?page=${page}` : "/shop",
    },
  };
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams;

  const currentPage = parsePage(params.page);

  const collections = params.collections
    ? params.collections.split(",").filter(Boolean)
    : [];

  const availability = params.availability
    ? params.availability
        .split(",")
        .filter(
          (value): value is "in-stock" | "out-of-stock" =>
            value === "in-stock" || value === "out-of-stock",
        )
    : [];

  const minPrice = parsePrice(params.minPrice);
  const maxPrice = parsePrice(params.maxPrice);

  const sort =
    params.sort === "price-asc" || params.sort === "price-desc"
      ? params.sort
      : "default";

  const [{ products, pagination, priceRange }, collectionList] =
    await Promise.all([
      getProducts({
        page: currentPage,
        limit: PRODUCTS_PER_PAGE,
        collections,
        availability,
        minPrice,
        maxPrice,
        sort,
      }),
      getCollections(),
    ]);

  return (
    <ShopClient
      initialProducts={products ?? []}
      collections={collectionList ?? []}
      pagination={pagination}
      priceRange={priceRange}
    />
  );
}