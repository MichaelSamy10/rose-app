import ProductItemSkeleton from '../../../../../components/skeleton/product-item.skeleton';

export default function ProductsListSkeleton() {
  return (
    <div className="products-list-skeleton grid w-full grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }, (_, i) => {
        return (
          <ProductItemSkeleton
            key={i}
            divCustomClasses="w-full"
            imgCustomClasses="h-72"
          />
        );
      })}
    </div>
  );
}
