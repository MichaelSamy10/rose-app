import ProductGallery from './product-gallery';
import { getProductDetailsService } from '@/lib/services/product-details.service';
import { Product } from '@/lib/types/product';
import ProductContent from './product-content';

type SkeletonProps = {
  params: { id: string };
};

export default async function ProductDetails({
  params,
}: SkeletonProps) {
  // Fetch product details
  const product: Product = await getProductDetailsService(
    params.id,
  );

  return (
    <section className="container m-auto mb-12 mt-6 flex w-11/12 flex-col gap-8 md:mt-16 lg:h-128 lg:flex-row lg:gap-16">
      {/* Product Gallery */}
      <ProductGallery images={product.images} />

      {/* Product Details */}
      <ProductContent product={product} />
    </section>
  );
}
