import RelatedProductsSkeleton from '@/components/skeleton/related-products-skeleton';
import { Suspense } from 'react';
import RecommendedProductsCarousel from '../../../../components/shared/recommended-products';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/auth';

type CartLayoutProps = {
  children: React.ReactNode;
  checkout: React.ReactNode;
};

export default async function CartLayout({
  children,
  checkout,
}: CartLayoutProps) {
  const session = await getServerSession(authOptions);

  const isLoggedIn = !!session;

  return (
    <div className="m-auto">
      <div className="mx-4 my-6 flex flex-col gap-10 sm:mx-8 md:my-12 lg:mx-20 lg:flex-row">
        <div className="w-full min-w-0 lg:w-2/3">{children}</div>
        <div className="w-full min-w-0 lg:w-2/5">{checkout}</div>
      </div>
      <div className="mx-auto w-11/12 px-6 pb-10 lg:px-0">
        {isLoggedIn && (
          <Suspense fallback={<RelatedProductsSkeleton />}>
            <RecommendedProductsCarousel />
          </Suspense>
        )}
      </div>
    </div>
  );
}
