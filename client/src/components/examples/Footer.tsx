import Footer from '../Footer';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: async ({ queryKey }) => {
        const response = await fetch(queryKey[0] as string);
        if (!response.ok) throw new Error('Network response was not ok');
        return response.json();
      },
    },
  },
});

export default function FooterExample() {
  return (
    <QueryClientProvider client={queryClient}>
      <Footer />
      <Toaster />
    </QueryClientProvider>
  );
}
