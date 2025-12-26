import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import axios from "axios";
import { addToCart } from "../redux/cartSlice";
import "../styles/product.css";

function Category() {
  
const [addedId, setAddedId] = useState(null);
  const { type } = useParams();
  const dispatch = useDispatch();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    let apiCategory = "";

    if (
      type === "tshirts" ||
      type === "pants" ||
      type === "traditional"
    ) {
      apiCategory = "women's clothing";
    } else if (type === "accessories") {
      apiCategory = "jewelery";
    }

    // ✅ encode category
    const encodedCategory = encodeURIComponent(apiCategory);

    axios
      .get(
        `https://fakestoreapi.com/products/category/${encodedCategory}`
      )
      .then(res => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("API error:", err);
        setLoading(false);
      });
  }, [type]);

  if (loading) {
    return 
  }

  if (products.length === 0) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h3>No products found</h3>
      </div>
    );
  }

  return (
    <div className="product-page">
      <h2 className="product-title">{type}</h2>

      <div className="product-grid">
        {products.map(product => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.title} />
            <h4>{product.title.slice(0, 40)}</h4>
            <p>₹ {Math.round(product.price * 80)}</p>
            <button
   className="add-btn"
  onClick={() => {
    dispatch(addToCart(product));
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 800);
  }}
>
  {addedId === product.id ? "Added ✓" : "Add to Cart"}
</button>

        

          </div>
        ))}
      </div>
    </div>
  );
}

export default Category;
