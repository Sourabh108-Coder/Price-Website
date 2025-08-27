import logo from './logo.svg';
import './App.css';
import SearchBar from './components/SearchBar';
import PriceComparison from './components/PriceComparison';
import mockProducts from './data/mockProducts';
import { useState } from 'react';

function App() {

  const [products, setProducts] = useState([]);

  const fetchProductPrices = (query)=>
  {
    const filtered = mockProducts.filter((product) =>
      product.name.toLowerCase().includes(query.toLowerCase()));

    const parsedResults = filtered.map((item) => ({
      name: item.name,
      image: item.image,
      priceAmazon: item.amazon.price,
      linkAmazon: item.amazon.link,
      priceFlipkart: item.flipkart.price,
      linkFlipkart: item.flipkart.link
    }));

    setProducts(parsedResults);
  }
  return (
    <div className="App">
       <h1 className='pr-ice'>🛒 Price Compare</h1>
      <SearchBar onSearch={fetchProductPrices} />
      <PriceComparison results={products} />
    </div>
  );
}

export default App;
