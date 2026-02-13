import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router';
import Home from './pages/Home.jsx';
import Shop from "./pages/Shop.jsx"
import Cart from "./pages/Cart.jsx"
import Header from './components/Header.jsx';

createRoot(document.getElementById('root')).render(
	<StrictMode>
		<BrowserRouter>
		<Header />
			<Routes>
				<Route index element={<Home />} />
				<Route path='shop' element={<Shop />} />
				<Route path='cart' element={<Cart />} />
			</Routes>
		</BrowserRouter>
	</StrictMode>,
);
