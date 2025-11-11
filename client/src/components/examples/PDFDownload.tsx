import PDFDownload from '../PDFDownload';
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

export default function PDFDownloadExample() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="p-8">
        <PDFDownload />
      </div>
      <Toaster />
    </QueryClientProvider>
  );
}
