import { useMutation } from '@tanstack/react-query';
import { signIn } from 'next-auth/react';

export const isDemoEnabled =
  process.env.NEXT_PUBLIC_DEMO_ENABLED === 'true';

function getCallbackUrl() {
  const params = new URLSearchParams(location.search);
  return (
    params.get('callbackUrl') ||
    `/${location.pathname.split('/')[1] || 'en'}`
  );
}

export default function useDemoLogin() {
  const {
    error,
    mutate: demoLogin,
    isPending,
  } = useMutation({
    mutationFn: async () => {
      const response = await signIn('demo', {
        redirect: false,
        callbackUrl: getCallbackUrl(),
      });

      if (response?.error) {
        throw new Error(response.error);
      }

      return response;
    },
    onSuccess: data => {
      location.href =
        typeof data?.url === 'string' ? data.url : getCallbackUrl();
    },
  });

  return { error, demoLogin, isPending };
}
