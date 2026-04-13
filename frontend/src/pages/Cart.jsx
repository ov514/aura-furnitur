import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const Cart = () => {
    const { cart, removeFromCart } = useContext(CartContext);

    if (!cart || !cart.cartItems || cart.cartItems.length === 0) {
        return (
            <div className="page-container glass-panel" style={{ textAlign: 'center', marginTop: '100px' }}>
                <h2 className="text-gradient">Your Cart is Empty</h2>
            </div>
        );
    }

    const total = cart.cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);

    return (
        <div className="page-container">
            <h1 className="text-gradient" style={{ marginBottom: '40px' }}>Shopping Cart</h1>
            <div className="glass-panel">
                {cart.cartItems.map((item) => (
                    <div key={item.product} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', alignItems: 'center' }}>
                        <div>
                            <h3>{item.name}</h3>
                            <p style={{ color: 'rgba(255,255,255,0.6)' }}>Qty: {item.qty} x ${item.price.toFixed(2)}</p>
                        </div>
                        <button className="btn-outline" onClick={() => removeFromCart(item.product)}>Remove</button>
                    </div>
                ))}
            </div>
            <div style={{ marginTop: '30px', textAlign: 'right' }}>
                <h2>Total: <span className="text-gradient">${total.toFixed(2)}</span></h2>
                <button className="btn-primary" style={{ marginTop: '20px' }}>Proceed to Checkout</button>
            </div>
        </div>
    );
};

export default Cart;
