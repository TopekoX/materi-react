# Setup

Langkah awal: memasang pustaka dan menyiapkan penyedianya di atas aplikasi.


```jsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

export const queryClient = new QueryClient();

<QueryClientProvider client={queryClient}>
  <App />
</QueryClientProvider>
```
