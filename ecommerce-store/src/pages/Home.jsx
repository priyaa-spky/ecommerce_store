import { useEffect, useState } from "react";

import ProductCard from "../components/ProductCard";

import Loading from "../components/Loading";

function Home() {

  const [products, setProducts] = useState([]);

  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("all");

  const [sort, setSort] = useState("default");


  // Fetch products and categories
  useEffect(() => {

    async function getProducts() {

      try {

        const response = await fetch(
          "https://fakestoreapi.com/products"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        setProducts(data);


        const categoryResponse = await fetch(
          "https://fakestoreapi.com/products/categories"
        );

        if (!categoryResponse.ok) {
          throw new Error("Failed to fetch categories");
        }

        const categoryData = await categoryResponse.json();

        setCategories(categoryData);

      }

      catch (err) {

        setError("Unable to load products. Please try again.");

      }

      finally {

        setLoading(false);

      }

    }

    getProducts();

  }, []);


  // Search, filter and sort products
  let filteredProducts = products.filter((product) =>

    product.title.toLowerCase().includes(search.toLowerCase())

  );


  if (category !== "all") {

    filteredProducts = filteredProducts.filter(
      (product) => product.category === category
    );

  }


  if (sort === "low") {

    filteredProducts.sort((a, b) => a.price - b.price);

  }

  else if (sort === "high") {

    filteredProducts.sort((a, b) => b.price - a.price);

  }


  if (loading) return <Loading />;


  if (error) return <h2>{error}</h2>;


  return (

    <div>

      <h1>Welcome to ShopEase</h1>

      <h2>Our Products</h2>


      {/* Search */}

      <input

        type="text"

        placeholder="Search products..."

        value={search}

        onChange={(e) => setSearch(e.target.value)}

      />


      {/* Category Filter */}

      <select

        value={category}

        onChange={(e) => setCategory(e.target.value)}

      >

        <option value="all">All Categories</option>

        {categories.map((cat) => (

          <option key={cat} value={cat}>
            {cat}
          </option>

        ))}

      </select>


      {/* Sorting */}

      <select

        value={sort}

        onChange={(e) => setSort(e.target.value)}

      >

        <option value="default">Default</option>

        <option value="low">Price: Low to High</option>

        <option value="high">Price: High to Low</option>

      </select>


      {/* Product Display */}

      <div className="product-grid">

        {filteredProducts.length === 0 ? (

          <h3>No products found</h3>

        ) : (

          filteredProducts.map((product) => (

            <ProductCard
              key={product.id}
              product={product}
            />

          ))

        )}

      </div>

    </div>

  );

}

export default Home;