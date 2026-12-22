import { ArrowRight, Check } from 'lucide-react';
import React from 'react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function About() {
  // Translations
  const t = useTranslations('pages.home.about');

  const features = t.raw('features') as string[];

  return (
    <section className="container m-auto mt-16 flex flex-col items-center gap-10 lg:mt-36 lg:h-[24.375rem] lg:flex-row lg:items-stretch lg:gap-20">
      <div className="flex shrink-0 flex-row items-center justify-center gap-2">
        <div className="relative before:absolute before:-inset-2 before:z-0 before:w-[calc(100%-2rem)] before:-translate-x-4 before:-translate-y-1.5 before:rotate-[3.09deg] before:rounded-[7.5rem] before:rounded-tl-[3.125rem] before:border-4 before:border-maroon-600 dark:before:border-softPink-400">
          {/* About Images */}
          <Image
            src="/assets/images/about/about-img-1.png"
            alt="logo"
            width={302}
            height={344}
            className="relative z-10 h-auto max-h-[21.5rem] w-40 rounded-[5rem] sm:w-72 sm:rounded-[7.5rem] rounded-tl-[3.125rem] object-cover"
          />
        </div>

        <div className="flex flex-col items-center justify-center gap-2">
          <Image
            src="/assets/images/about/about-img-2.png"
            alt="logo"
            width={193}
            height={193}
            className="h-auto w-28 rounded-full object-cover sm:w-48"
          />
          <Image
            src="/assets/images/about/about-img-3.png"
            alt="logo"
            width={193}
            height={144}
            className="h-auto max-h-36 w-28 sm:w-48 rounded-bl-[3.125rem] rounded-br-[6.25rem] rounded-tl-[3.125rem] rounded-tr-[6.25rem] object-cover"
          />
        </div>
      </div>
      <div className="flex w-full flex-col justify-center gap-5 md:gap-6">
        {/* Heading */}
        <p className="font-bold uppercase tracking-[0.25em] text-softPink-500 dark:text-maroon-400">
          {t('header')}
        </p>

        <div className="flex w-full flex-col gap-2 lg:w-11/12">
          <h3 className="text-2xl font-bold md:text-3xl text-maroon-700 dark:text-softPink-200">
            {t.rich('title', {
              span: (chunk: string) => (
                <span className="text-softPink-500 dark:text-maroon-400">
                  {chunk}
                </span>
              ),
            })}
          </h3>

          {/* Description */}
          <p className="leading-snug text-zinc-500 lg:leading-none">
            {t('description')}
          </p>
        </div>

        <Button
          asChild
          className="w-fit bg-maroon-600 px-5 py-4 text-base dark:bg-softPink-200"
        >
          <Link href={'/products'}>
            {t('button')}
            <ArrowRight className="rtl:rotate-180" />
          </Link>
        </Button>

        <ul className="grid w-fit grid-cols-1 gap-x-6 sm:grid-cols-2">
          {features.map((feat, index) => (
            <li
              key={index}
              className="flex min-h-[2.625rem] items-center gap-3 md:gap-5"
            >
              <Check className="size-5 text-maroon-700 dark:text-softPink-400" />
              {feat}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
