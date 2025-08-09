import './index.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import MainPage from '@/pages'

const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			refetchOnWindowFocus: false,
			retry: false
		},
	},
})

const App = () => {
	return (
		<QueryClientProvider client={queryClient}>
			<MainPage/>
			<ReactQueryDevtools initialIsOpen={false} buttonPosition={'bottom-left'}/>
		</QueryClientProvider>
	)
}

export default App
