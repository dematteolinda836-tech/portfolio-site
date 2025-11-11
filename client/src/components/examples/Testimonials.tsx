import Testimonials from '../Testimonials';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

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

export default function TestimonialsExample() {
  return (
    <QueryClientProvider client={queryClient}>
      <Testimonials />
    </QueryClientProvider>
  );
}
