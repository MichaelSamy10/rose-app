import TitleComponents from './title';
import LowStockCard from './low-stock-content';
import { useTranslations } from 'next-intl';
import { Suspense } from 'react';
import CardSkeleton from './skeleton/card-skeleton';

export default function LowStockProducts() {
  // ^ Translations
  const t = useTranslations('pages.dashboard');

  return (
    <div className="flex max-h-112 min-w-0 flex-col rounded-xl bg-white p-4 sm:p-6">
      {/* title  */}
      <TitleComponents title={t('low-stock-products')} />
      {/* content */}
      <div className="flex-1 overflow-y-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <Suspense fallback={<CardSkeleton />}>
          <LowStockCard />
        </Suspense>
      </div>
    </div>
  );
}
