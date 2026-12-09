import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import useDebounce from '../hooks/useDebounce';
import useFetch from '../hooks/useFetch';

export default function Products() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const debouncedSearch = useDebounce(search, 500);
  const { data, loading, error } = useFetch('https://dummyjson.com/products?limit=0');
  const products = data?.products || [];
  const categories = [...new Set(products.map(product => product.category))].sort();
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(debouncedSearch.trim().toLowerCase());
    const matchesCategory = category === 'all' || product.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <h1>Explore products</h1>
      <p className="muted">Find your favourite products and add them to your cart.</p>
      <div className="filters">
        <input type="search" aria-label="Search products" placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} />
        <select aria-label="Filter by category" value={category} onChange={e => setCategory(e.target.value)}>
          <option value="all">All categories</option>
          {categories.map(item => <option key={item} value={item}>{item.replaceAll('-', ' ')}</option>)}
        </select>
      </div>
      {loading ? <p role="status" className="message">Loading products...</p>
        : error ? <p role="alert" className="message error">Could not load products: {error}</p>
        : <>
          <p className="muted" aria-live="polite">{filteredProducts.length} products found</p>
          {filteredProducts.length === 0 ? <p className="message">No products found.</p>
            : <div className="product-grid">{filteredProducts.map(product => <ProductCard key={product.id} product={product} />)}</div>}
        </>}
    </>
  );
}
