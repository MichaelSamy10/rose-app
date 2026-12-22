'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Menu as MenuIcon, X } from 'lucide-react';
import { usePathname } from '@/i18n/navigation';
import { cn } from '@/lib/utils/tailwind-merge';

/**
 * Wraps the dashboard sidebar: a fixed column on large screens and a
 * slide-in drawer (opened from a top bar) on smaller screens.
 */
export default function DashboardDrawer({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Close the drawer after navigating
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Lock page scroll while the drawer is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <div className={className}>
      {/* Mobile top bar */}
      <div className="flex items-center justify-between border-b border-black/[8%] bg-white px-4 py-2 lg:hidden">
        <Image
          src="/assets/images/logo/logo.png"
          alt="rose app logo"
          width={48}
          height={48}
          className="h-auto w-12"
        />
        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(true)}
          className="rounded-lg p-2 text-zinc-700 hover:bg-zinc-100"
        >
          <MenuIcon size={26} />
        </button>
      </div>

      {/* Backdrop */}
      <div
        aria-hidden
        onClick={() => setIsOpen(false)}
        className={cn(
          'fixed inset-0 z-40 bg-black/40 transition-opacity lg:hidden',
          isOpen
            ? 'visible opacity-100'
            : 'invisible opacity-0',
        )}
      />

      {/* Sidebar */}
      <div
        className={cn(
          'fixed inset-y-0 start-0 z-50 w-72 max-w-[85vw] overflow-y-auto transition-transform duration-300',
          'lg:static lg:z-auto lg:h-full lg:w-auto lg:max-w-none lg:translate-x-0 lg:overflow-visible',
          isOpen
            ? 'translate-x-0'
            : '-translate-x-full rtl:translate-x-full',
        )}
      >
        <button
          type="button"
          aria-label="Close menu"
          onClick={() => setIsOpen(false)}
          className="absolute end-3 top-3 z-10 rounded-lg p-2 text-zinc-700 hover:bg-zinc-100 lg:hidden"
        >
          <X size={22} />
        </button>
        {children}
      </div>
    </div>
  );
}
