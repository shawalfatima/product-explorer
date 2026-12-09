import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <article className="card">
      <Link className="image-wrap" to={`/product/${product.id}`}>
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
      </Link>
      <div className="card-body">
        <p className="category">{product.category.replaceAll('-', ' ')}</p>
        <h2><Link to={`/product/${product.id}`}>{product.title}</Link></h2>
        <p className="price">${product.price.toFixed(2)}</p>
        <div className="card-actions">
          <Link className="button secondary" to={`/product/${product.id}`}>Details</Link>
          <button onClick={() => addToCart(product)}>Add to cart</button>
        </div>
      </div>
    </article>
  );
}
