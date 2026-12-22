'use client';

import { useEffect, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/button';
import useDemoLogin, { isDemoEnabled } from '../hooks/use-demo-login';

export default function DemoLoginButton() {
  // ^ translation
  const t = useTranslations('pages.login.login-form');

  // ^ Mutation
  const { error, demoLogin, isPending } = useDemoLogin();

  // ^ Auto sign-in when visitors land on /login?demo=1
  const searchParams = useSearchParams();
  const autoTriggered = useRef(false);
  const shouldAutoLogin = searchParams.get('demo') === '1';

  useEffect(() => {
    if (isDemoEnabled && shouldAutoLogin && !autoTriggered.current) {
      autoTriggered.current = true;
      demoLogin();
    }
  }, [shouldAutoLogin, demoLogin]);

  if (!isDemoEnabled) return null;

  return (
    <div className="w-full max-w-sm space-y-3">
      <div className="flex items-center gap-3 text-sm text-zinc-500">
        <span className="h-px flex-1 bg-zinc-200" />
        {t('or')}
        <span className="h-px flex-1 bg-zinc-200" />
      </div>

      <Button
        type="button"
        variant="outline"
        disabled={isPending}
        onClick={() => demoLogin()}
        className="h-10 w-full border-maroon-600 text-maroon-700 hover:bg-maroon-50"
      >
        {t('demoButton')}
      </Button>

      <p className="text-center text-xs text-zinc-500">
        {t('demoHint')}
      </p>

      {error?.message && (
        <p className="text-center text-sm text-red-400">
          *{error.message}
        </p>
      )}
    </div>
  );
}
