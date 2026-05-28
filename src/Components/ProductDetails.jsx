
import { useParams } from "react-router";

import { data } from "./Data";

function ProductDetails() {
  const { id } = useParams();

  const product = data.find((item) => item.id === Number(id));

  return (
    <div className="details-page">
      <div className="details-card">
        <img src={product.image} alt={product.name} />

        <div>
          <h1>{product.name}</h1>

          <h2>{product.price}</h2>

          <p>
            Premium quality fashion product with stylish design and modern
            look.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;