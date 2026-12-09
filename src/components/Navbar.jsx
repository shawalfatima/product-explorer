import React from 'react';
import { NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { totalItems } = useCart();
  return (
    <header className="navbar">
      <nav className="nav-inner">
        <NavLink className="brand" to="/">Product Explorer</NavLink>
        <div className="nav-links">
          <NavLink to="/" end>Products</NavLink>
          <NavLink to="/cart">Cart <span className="count">{totalItems}</span></NavLink>
        </div>
      </nav>
    </header>
  );
}
