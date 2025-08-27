import React from 'react';

function PriceComparison({ results }) {
  return (
    <div className='pr-com'>
      {results.length === 0 && <p>No products found. Try searching something like "laptop", "Samsung", or "headphones".</p>}
      {results.map((product, idx) => (
        <div key={idx} className="product-card">
          <h3>{product.name}</h3>
          <img src={product.image} alt={product.name} />
          <p><strong>Amazon:</strong> {product.priceAmazon} | <a href={product.linkAmazon} target="_blank" rel="noreferrer">View</a></p>
          <p><strong>Flipkart:</strong> {product.priceFlipkart} | <a href={product.linkFlipkart} target="_blank" rel="noreferrer">View</a></p>
        </div>
      ))}
    </div>
  );
}

export default PriceComparison;
