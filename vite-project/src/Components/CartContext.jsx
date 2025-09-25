import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
    const [cart, setCart] = useState(() => {
        const raw = localStorage.getItem("shoppingcart");
        return raw ? new Map(JSON.parse(raw)) : new Map();
    });
    const clearCart = () => {
        setCart(new Map());
    };

    useEffect(() => {
        localStorage.setItem("shoppingcart", JSON.stringify(Array.from(cart.entries())));
    }, [cart]);

    return <CartContext.Provider value={{ cart, setCart, clearCart }}>{children}</CartContext.Provider>;
}

export function useCart() {
    return useContext(CartContext);
}
