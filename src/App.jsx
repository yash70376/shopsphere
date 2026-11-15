
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Products from "./pages/Products/Products";
import Navbar from "./components/Navbar/Navbar";
import Cart from "./pages/Cart/Cart";
import Checkout from "./pages/Checkout/Checkout";

import { CartProvider } from "./context/CartContext";

function App() {
    return (
        <BrowserRouter>
            <CartProvider>
                <Navbar />

                <Routes>
                    <Route path="/" element={<Products />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/checkout" element={<Checkout />} />
                </Routes>

            </CartProvider>
        </BrowserRouter>
    );
}

export default App;
