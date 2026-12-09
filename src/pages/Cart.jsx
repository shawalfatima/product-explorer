import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, totalItems, totalPrice } = useCart();
  return (
    <>
      <h1>Shopping cart</h1>
      {cart.length === 0 ? <div className="message">Your cart is empty. <Link to="/">Browse products</Link></div>
        : <>
          <div className="cart-list">
            {cart.map(item => (
              <article className="cart-item" key={item.id}>
                <img src={item.thumbnail} alt={item.title} />
                <div className="cart-info"><h2><Link to={`/product/${item.id}`}>{item.title}</Link></h2><p>${item.price.toFixed(2)} each</p></div>
                <div className="quantity">
                  <button aria-label={`Decrease ${item.title} quantity`} disabled={item.quantity === 1} onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                  <span>{item.quantity}</span>
                  <button aria-label={`Increase ${item.title} quantity`} onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
                <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                <button className="remove" onClick={() => removeFromCart(item.id)}>Remove</button>
              </article>
            ))}
          </div>
          <section className="summary">
            <h2>Order summary</h2>
            <p>Total items: {totalItems}</p>
            <p className="price">Total: ${totalPrice.toFixed(2)}</p>
            <Link className="button secondary" to="/">Continue shopping</Link>
          </section>
        </>}
    </>
  );
}
