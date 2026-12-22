'use client'

import {usePathname , Link } from '@/i18n/navigation';
import { cn } from '@/lib/utils/tailwind-merge';
import { CircleUser, Lock } from 'lucide-react';
import { useTranslations } from 'next-intl';

export default function SideBarLinks() {
  // ^ translations
  const t = useTranslations('pages.profile');

  // ^ hooks
  const pathname = usePathname();

  return (
    <div className="flex flex-row gap-2 overflow-x-auto px-1 py-1 md:flex-col md:justify-center md:gap-3 md:px-6 md:py-0">
      {/* profile */}
      <Link
        href={'/profile'}
        className={cn(`flex shrink-0 items-center gap-3 whitespace-nowrap rounded-lg px-4 py-3 md:mb-2` ,
          pathname === '/profile'
            ? 'bg-zinc-800 text-white '
            : 'hover:bg-gray-200/50'
        )}
      >
        <CircleUser />
        {t('sidebar.my-account')}
      </Link>

      {/* change-password */}
      <Link
        href={'/change-password'}
        className={cn(`flex shrink-0 items-center gap-3 whitespace-nowrap rounded-lg px-4 py-3 md:mb-2` ,
          pathname === '/change-password'
            ? 'bg-zinc-800 text-white'
            : 'hover:bg-gray-200/50'
        )}
      >
        <Lock />
        {t('sidebar.change-password')}
      </Link>
    </div>
  );
}
