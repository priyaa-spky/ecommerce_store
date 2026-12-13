import { Link } from "react-router-dom";

import { useCart } from "../context/CartContext";

function Navbar() {

  const { itemCount } = useCart();

  return (

    <nav className="navbar">

      <h2>
        <Link to="/">ShopEase</Link>
      </h2>

      <div>

        <Link to="/">Home</Link>

        <Link to="/cart">
          Cart ({itemCount})
        </Link>

      </div>

    </nav>

  );

}

export default Navbar;