import { notFound } from "next/navigation";

import { getProducts } from "@/actions/product.actions";
import {
  getProductReviews,
  getReviewEligibility,
} from "@/actions/review.actions";
import { getProduct } from "@/lib/get-product";

import ProductGallery from "./components/product-gallery";
import ProductInfo from "./components/product-info";
import ProductReviews from "./components/product-reviews";
import RelatedProducts from "./components/related-products";
import StickyAddToCartBar from "./components/sticky-add-to-cart-bar";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) {
    notFound();
  }

  const [reviewsData, eligibility, { products }] = await Promise.all([
    getProductReviews(product.slug),
    getReviewEligibility(product.slug),
    getProducts({ page: 1, limit: 10 }),
  ]);

  const relatedProducts = products
    .filter(
      (item) =>
        item._id !== product._id &&
        item.collectionId?._id === product.collectionId?._id,
    )
    .slice(0, 4);

  return (
    <>
      <div className="flex min-h-screen flex-col px-6 pt-[9rem] lg:flex-row lg:items-start lg:px-0">
        <ProductGallery media={product.media} name={product.name} />
        <ProductInfo product={product} />
      </div>

      <ProductReviews
        product={product}
        reviewsData={reviewsData}
        canReview={eligibility.canReview}
      />

      <RelatedProducts products={relatedProducts} />

      <StickyAddToCartBar product={product} />
    </>
  );
}