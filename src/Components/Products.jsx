import { useContext, useRef, useState } from "react";
import { Link } from "react-router";
import { CartContext } from "../App";
import { data } from "./Data";

function Products() {
  const [search, setSearch] = useState("");

  const [filteredData, setFilteredData] = useState(data);

  const timerRef = useRef(null);

  const { cart, setCart } = useContext(CartContext);

  function handleInput(e) {
    const value = e.target.value;

    setSearch(value);

    clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      const result = data.filter((item) =>
        item.name.toLowerCase().includes(value.toLowerCase())
      );

      setFilteredData(result);
    }, 500);
  }

  function addToCart(item) {
    setCart([...cart, item]);
  }

  return (
    <div className="products-page">
      <input
        className="search"
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={handleInput}
      />

      <div className="product-container">
        {filteredData.map((item) => (
          <div className="product-card" key={item.id}>
            <img src={item.image} alt={item.name} />

            <h3>{item.name}</h3>

            <p>{item.price}</p>

            <div className="btn-box">
              <Link className="details-btn" to={`/product/${item.id}`}>
                Details
              </Link>

              <button className="btn" onClick={() => addToCart(item)}>
                Add To Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;