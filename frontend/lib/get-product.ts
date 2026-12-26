// lib/get-product.ts
import { cache } from "react";
import { getProductBySlug } from "@/actions/product.actions";

export const getProduct = cache(getProductBySlug);