import { Link } from "react-router-dom";

import { useCart } from "../context/CartContext";


function Cart() {

  const {

    cartItems,

    totalPrice,

    increaseQuantity,

    decreaseQuantity,

    removeFromCart

  } = useCart();


  if (cartItems.length === 0) {

    return (

      <div className="empty-cart">

        <h1>Your Cart is Empty!</h1>

        <Link to="/">Continue Shopping</Link>

      </div>

    );

  }


  return (

    <div>

      <h1>Shopping Cart</h1>


      {cartItems.map((item) => (

        <div className="cart-item" key={item.id}>

          <img src={item.image} alt={item.title} />

          <h3>{item.title}</h3>

          <p>${item.price}</p>


          <button onClick={() => decreaseQuantity(item.id)}>
            -
          </button>

          <span>{item.quantity}</span>

          <button onClick={() => increaseQuantity(item.id)}>
            +
          </button>


          <button onClick={() => removeFromCart(item.id)}>
            Remove
          </button>


          <p>
            Total: ${(item.price * item.quantity).toFixed(2)}
          </p>

        </div>

      ))}


      <h2>
        Grand Total: ${totalPrice.toFixed(2)}
      </h2>


      <Link to="/">
        Continue Shopping
      </Link>

    </div>

  );

}

export default Cart;