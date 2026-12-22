import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import CarouselDemo from './hero-carousel';
import { useTranslations } from 'next-intl';

export function CardDemo() {
  // Translations
  const t = useTranslations('pages.home.hero-card');

  return (
    <section className="mx-auto mt-6 md:mt-10">
      <div className="flex flex-col-reverse items-stretch justify-center gap-4 md:gap-6 lg:flex-row lg:items-center">
        <div className="relative h-64 w-full shrink-0 overflow-hidden rounded-2xl sm:h-80 lg:h-[440px] lg:w-80">
          <Image
            src="/images/heroImage.png"
            alt="Special gifts"
            fill
            className="object-cover"
            priority
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/20 to-transparent" />
          {/* card content */}
          <div className="absolute inset-0 flex items-end p-6 text-white">
            <div className="flex flex-col gap-3">
              <span className="w-fit rounded-full bg-white/90 px-3 py-1 text-xs text-maroon-600">
                {t('badge')}
              </span>
              <h3 className="text-2xl font-semibold leading-snug">
                {t('title')}
              </h3>
              <Button
                asChild
                variant={'secondary'}
                className="w-fit bg-white text-maroon-600"
              >
                <Link href="/products">
                  {t('button')}{' '}
                  <ArrowRight
                    strokeWidth={3}
                    className="rtl:rotate-180"
                  />
                </Link>
              </Button>
            </div>
          </div>
        </div>
        <CarouselDemo />
      </div>
    </section>
  );
}
