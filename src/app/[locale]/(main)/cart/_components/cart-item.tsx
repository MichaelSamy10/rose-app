'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CartItem as TCartItem } from '@/lib/types/cart';
import { Minus, Plus, Star, Trash2 } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import React, { useState } from 'react';
import {
  decreaseBtnHandler,
  increaseBtnHandler,
  inputHandler,
  removeBtnHandler,
} from '../_utils/cart-item-utils';

// Cart item props
type CartItemProps = {
  item: TCartItem;
};

export default function CartItem({ item }: CartItemProps) {
  // Translation
  const t = useTranslations('pages.cart.cart-item');

  // States
  const [quantity, setQuantity] = useState(item.quantity);
  const { status } = useSession();

  // variables
  const isLoggedIn = status === 'authenticated';

  // Handlers
  // Increase button handler
  const onIncrease = () =>
    increaseBtnHandler(
      quantity,
      setQuantity,
      isLoggedIn,
      item,
    );

  // Decrease button handler
  const onDecrease = () =>
    decreaseBtnHandler(
      quantity,
      setQuantity,
      isLoggedIn,
      item,
    );
    
  // Remove button handler
  const onRemove = () => removeBtnHandler(isLoggedIn, item);

  // Input handler
  const onInputBlur = () =>
    inputHandler(item, quantity, setQuantity, isLoggedIn);

  // on input change handler
  const onChangeHandler = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const val = e.target.value;
    // If input is cleared or set to 0, force it to 1
    if (val === '' || parseInt(val) < 1) {
      setQuantity(1);
    } else if (/^\d+$/.test(val)) {
      setQuantity(parseInt(val));
    }
  };

  return (
    <div className="flex min-h-40 flex-row gap-3 border-b sm:gap-4 border-b-zinc-200 pb-5 last:border-none dark:border-b-zinc-700">
      {/* Item image */}
      <Image
        src={item.product.imgCover}
        alt="cart-item"
        width={117}
        height={140}
        className="h-28 w-20 shrink-0 rounded-lg object-cover sm:h-36 sm:w-[117px]"
      />

      {/* Item info */}
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
        <div className="flex flex-row items-start justify-between gap-2">
          <div>
            {/* Item title */}
            <h3 className="text-base font-semibold text-maroon-700 sm:text-lg dark:text-maroon-400">
              {item.product.title}
            </h3>
            {/* Item rating */}
            <div className="flex flex-row flex-wrap items-center gap-1 text-sm sm:text-base">
              <Star
                fill="orange"
                stroke="orange"
                strokeWidth={2}
                size={20}
              />
              {t('rating')}
              <span className="font-medium">
                {item.product.rateAvg}/5
              </span>
              {/* Item rating count */}
              <span className="font-medium text-blue-600 dark:text-blue-400">
                ({item.product.rateCount} {t('ratingCount')}
                )
              </span>
            </div>
          </div>

          {/* Remove button */}
          <Button
            className="w-auto shrink-0 px-3 sm:w-24"
            aria-label={t('remove')}
            variant={'destructive'}
            onClick={onRemove}
          >
            <Trash2 />
            <span className="hidden sm:inline">{t('remove')}</span>
          </Button>
        </div>

        {/* Item price */}
        <div className="flex flex-row flex-wrap items-end justify-between gap-2">
          <p>
            <span className="font-medium text-maroon-600 dark:text-maroon-400">
              (×{quantity})
            </span>
            <span className="ms-1 text-xl font-bold sm:text-2xl">
              {item.product.price * quantity}
            </span>
            <span className="ms-1 font-medium">
              {t('currency')}
            </span>
          </p>

          {/* Quantity buttons */}
          <div className="flex flex-row gap-2">
            {/* Decrease button */}
            <Button
              variant={'secondary'}
              className="size-10 px-3 py-2 sm:size-12 sm:px-4"
              onClick={onDecrease}
            >
              <Minus size={20} />
            </Button>

            {/* Quantity input */}
            <Input
              inputMode="numeric"
              min="1"
              width={100}
              height={50}
              className="h-10 w-14 text-center sm:h-12 sm:w-24"
              placeholder={item.quantity.toString()}
              value={quantity}
              onChange={onChangeHandler}
              onBlur={onInputBlur}
            />

            {/* Increase button */}
            <Button
              variant={'secondary'}
              className="size-10 px-3 py-2 sm:size-12 sm:px-4"
              onClick={onIncrease}
            >
              <Plus size={20} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
