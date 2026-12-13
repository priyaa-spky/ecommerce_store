import { Link } from "react-router-dom";

function NotFound() {

  return (

    <div className="not-found">

      <h1>404 - Page Not Found</h1>

      <p>Sorry, this page does not exist.</p>

      <Link to="/">Go Home</Link>

    </div>

  );

}

export default NotFound;