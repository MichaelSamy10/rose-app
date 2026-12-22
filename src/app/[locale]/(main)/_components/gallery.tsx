import SectionHeader from '@/components/shared/section-header';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import React from 'react';

// Gallery Image Type
type GalleryImage = {
  src: string;
  height: number;
};

// Gallery Column Type
export type GalleryColumn = GalleryImage[];

// Gallery Columns Data
export const GALLERY_COLUMNS: GalleryColumn[] = [
  [
    {
      src: '/assets/images/gallery/Frame 74.svg',
      height: 617,
    },
    {
      src: '/assets/images/gallery/Frame 79.svg',
      height: 406,
    },
  ],
  [
    {
      src: '/assets/images/gallery/Frame 75.svg',
      height: 411,
    },
    {
      src: '/assets/images/gallery/Frame 78.svg',
      height: 611,
    },
  ],
  [
    {
      src: '/assets/images/gallery/Frame 76.svg',
      height: 411,
    },
    {
      src: '/assets/images/gallery/Frame 80.svg',
      height: 611,
    },
  ],
];

export default function Gallery() {
  // Translations
  const t = useTranslations('pages.home.gallery');

  return (
    <section className="container mx-auto mt-16 lg:mt-32">
      <SectionHeader
        title={t('title')}
        description={t('description')}
      />

      {/* Masonry Grid Gallery */}
      <div className="mt-6 flex justify-center md:mt-10">
        <div className="grid w-full max-w-[1284px] grid-cols-3 gap-1.5 sm:gap-3">
          {/* Gallery Columns */}
          {GALLERY_COLUMNS.map((column, columnIndex) => (
            <div
              key={columnIndex}
              className="flex flex-col gap-1.5 sm:gap-3"
            >
              {/* Gallery Images */}
              {column.map((img, index) => (
                <Image
                  key={index}
                  src={img.src}
                  alt="Gallery image"
                  width={420}
                  height={img.height}
                  className="h-auto w-full"
                  sizes="(max-width: 1284px) 33vw, 420px"
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
