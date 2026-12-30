import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  CATALOG_PRODUCTS,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/data/products";
import { ProductDetailView } from "@/components/catalog/product-detail-view";

export function generateStaticParams() {
  return CATALOG_PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: `${product.name} | Atelier Noir`,
      description: product.description,
      images: product.images[0] ? [{ url: product.images[0] }] : undefined,
    },
  };
}

export default async function ProductPage({
  params,
}: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product.id, 4);

  return (
    <ProductDetailView
      key={product.id}
      product={product}
      relatedProducts={relatedProducts}
    />
  );
}
