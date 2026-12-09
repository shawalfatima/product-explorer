import React from 'react';
import { useParams, Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const { data: product, loading, error } = useFetch(`https://dummyjson.com/products/${encodeURIComponent(id)}`);
  const { addToCart } = useCart();

  if (loading) return <p role="status" className="message">Loading product details...</p>;
  if (error || !product) return <><Link to="/">Back to products</Link><p role="alert" className="message error">Could not load product: {error || 'Product not found'}</p></>;

  return (
    <>
      <Link className="back-link" to="/">← Back to products</Link>
      <article className="detail">
        <img src={product.images?.[0] || product.thumbnail} alt={product.title} />
        <div>
          <p className="category">{product.category.replaceAll('-', ' ')}</p>
          <h1>{product.title}</h1>
          <p className="price">${product.price.toFixed(2)}</p>
          <p>{product.description}</p>
          <p>Rating: {product.rating} / 5</p>
          <p>Stock: {product.stock}</p>
          {product.brand && <p>Brand: {product.brand}</p>}
          <button onClick={() => addToCart(product)}>Add to cart</button>
        </div>
      </article>
    </>
  );
}
