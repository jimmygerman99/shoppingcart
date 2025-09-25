import { useState } from "react";
import Item from "../Components/Item";
import "../Styles/Shop.css";
import products from "../data/products.json";
import { useCart } from "../Components/CartContext";

export default function Shop() {
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const { cart, setCart } = useCart();
    const handleAdd = (id, quantity) => {
        setCart((prevCart) => {
            const newCart = new Map(prevCart);
            if (newCart.has(id)) {
                newCart.set(id, newCart.get(id) + quantity);
            } else {
                newCart.set(id, quantity);
            }
            console.log("Cart after add:", Array.from(newCart.entries()));
            return newCart;
        });
        setQuantity(1);
        setSelectedProduct(null);
    };

    return (
        <div className="container">
            <div className="shop">
                {products.map((product) => (
                    <div className="no-style" key={product.id} onClick={() => setSelectedProduct(product)}>
                        <Item title={product.title} price={product.price} image={product.image} />
                    </div>
                ))}
            </div>

            {selectedProduct && (
                <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <h2>{selectedProduct.title}</h2>
                        <img src={selectedProduct.image} alt={selectedProduct.title} />
                        <p>${selectedProduct.price}</p>
                        <label>
                            Quantity:
                            <input
                                type="number"
                                min="1"
                                defaultValue="1"
                                onChange={(e) => setQuantity(Number(e.target.value) || 1)}
                            />
                        </label>
                        <button onClick={() => handleAdd(selectedProduct.id, quantity)}>Add</button>
                        <button onClick={() => setSelectedProduct(null)}>Close</button>
                    </div>
                </div>
            )}
        </div>
    );
}
