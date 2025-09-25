//THis
import "../Styles/Cart.css";
import { useCart } from "../Components/CartContext";
import products from "../data/products.json";
import { useState } from "react";
export default function Cart() {
    const { cart, clearCart } = useCart();
    const [purchaseWindow, setPurchaseWindow] = useState(false);
    const isEmpty = cart.size === 0;
    let total = 0;
    return (
        <div className="cart">
            <div className="row" id="header">
                <span id="item">Item</span> <span id="quantity">Quantity</span> <span id="price">Price</span>
            </div>
            {isEmpty ? (
                <div className="empty">Your Cart is Empty</div>
            ) : (
                Array.from(cart.entries()).map(([id, quantity]) => {
                    const product = products.find((p) => p.id === id);
                    total += product?.price * quantity;
                    return (
                        <div className="row" key={id}>
                            <span id="item">{product.title}</span>
                            <span id="quantity">{quantity}</span>
                            <span id="price">${(product?.price * quantity).toFixed(2)}</span>
                        </div>
                    );
                })
            )}
            <div className="row" id="total">
                <p>Total</p>
                <span id="price">${total.toFixed(2)}</span>
            </div>
            <div className="row" id="bottom">
                <button className="btn" onClick={clearCart}>
                    Clear Cart
                </button>
                <button className="btn" onClick={() => setPurchaseWindow(true)}>
                    Purchase
                </button>
            </div>
            {purchaseWindow && (
                <div className="paymentOverlay">
                    <div className="paymentWindow" onClick={(e) => e.stopPropagation()}>
                        <h3>Shipping Address</h3>
                        <label>Address</label>
                        <input />
                        <label>City</label>
                        <input />
                        <label>State</label>
                        <input />
                        <div className="btns">
                            <button onClick={() => setPurchaseWindow(false)}>Cancel</button>
                            <button>Purchase</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
