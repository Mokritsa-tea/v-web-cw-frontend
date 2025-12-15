import { RouterProvider } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { router } from './router';

const queryClient = new QueryClient();

export const Providers = ({ children }: { children?: React.ReactNode }) => (
  <QueryClientProvider client={queryClient}>
    <RouterProvider router={router} />
    {children}
  </QueryClientProvider>
);
