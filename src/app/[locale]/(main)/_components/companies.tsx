import { useTranslations } from 'next-intl';
import Image from 'next/image';
import React from 'react';

// Companies Logos
export const COMPANIES = [
  'image 36.svg',
  'image 40.svg',
  'image 41.svg',
  'image 38.svg',
  'image 39.svg',
  'image 37.svg',
];

export default function Companies() {
  // Translations
  const t = useTranslations('pages.home.companies');

  return (
    <section className="m-auto mb-20 mt-16 flex w-11/12 flex-col gap-8 rounded-2xl bg-maroon-50 px-4 py-8 md:gap-10 md:px-6 md:py-10 lg:mb-96 lg:mt-36 xl:w-fit dark:bg-zinc-700">
      {/* Heading */}
      <h3 className="text-center text-2xl font-bold md:text-4xl text-maroon-700 dark:text-softPink-200">
        {t.rich('heading', {
          span: (chunk: string) => (
            <span className="text-softPink-500 dark:text-maroon-400">
              {chunk}
            </span>
          ),
        })}
      </h3>

      {/* Companies Logos */}
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-6 md:gap-x-12 xl:flex-nowrap xl:gap-16">
        {COMPANIES.map((company, index) => (
          <Image
            key={index}
            src={`/assets/images/companies/${company}`}
            alt="company logo"
            width={146}
            height={50}
            className="h-auto w-24 sm:w-28 md:w-[146px]"
          />
        ))}
      </div>
    </section>
  );
}
