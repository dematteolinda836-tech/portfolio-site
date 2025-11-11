import Work from '../Work';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      queryFn: async ({ queryKey }: { queryKey: readonly unknown[] }) => {
        const response = await fetch(queryKey[0] as string);
        if (!response.ok) throw new Error('Network response was not ok');
        return response.json();
      },
    },
  },
});

export default function WorkExample() {
  return (
    <QueryClientProvider client={queryClient}>
      <Work />
    </QueryClientProvider>
  );
}
