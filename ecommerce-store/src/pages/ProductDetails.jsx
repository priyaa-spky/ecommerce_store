import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import { useCart } from "../context/CartContext";

import Loading from "../components/Loading";


function ProductDetails() {

  const { id } = useParams();

  const [product, setProduct] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const { addToCart } = useCart();


  useEffect(() => {

    async function getProduct() {

      try {

        const response = await fetch(
          `https://fakestoreapi.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data = await response.json();

        setProduct(data);

      }

      catch (err) {

        setError("Product not found");

      }

      finally {

        setLoading(false);

      }

    }

    getProduct();

  }, [id]);


  if (loading) return <Loading />;


  if (error) return <h2>{error}</h2>;


  return (

    <div className="details">

      <img src={product.image} alt={product.title} />

      <h1>{product.title}</h1>

      <h2>${product.price}</h2>

      <p>{product.description}</p>

      <p>Category: {product.category}</p>

      <p>⭐ {product.rating.rate}</p>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>

    </div>

  );

}

export default ProductDetails;