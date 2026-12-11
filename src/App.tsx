import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { MainLayout } from '@/presentation/layouts/MainLayout';
import { DashboardPage } from '@/presentation/pages/DashboardPage';
import { LeadsPage } from '@/presentation/pages/LeadsPage';
import { OpportunitiesPage } from '@/presentation/pages/OpportunitiesPage';
import { QuotesPage } from '@/presentation/pages/QuotesPage';
import { ActivitiesPage } from '@/presentation/pages/ActivitiesPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 2,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/leads" element={<LeadsPage />} />
            <Route path="/opportunities" element={<OpportunitiesPage />} />
            <Route path="/quotes" element={<QuotesPage />} />
            <Route path="/activities" element={<ActivitiesPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export default App;