import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const CartWidget = () => {
  const { totalQuantity } = useCart();

  return (
    <Link to="/cart" className="cart-widget" style={{ position: "relative" }}>
      🛒
      {totalQuantity > 0 && (
        <span
          style={{
            position: "absolute",
            top: "-8px",
            right: "-10px",
            background: "#ff6b5c",
            color: "#fff",
            borderRadius: "999px",
            padding: "2px 7px",
            fontSize: "12px",
            fontWeight: 700,
          }}
        >
          {totalQuantity}
        </span>
      )}
    </Link>
  );
};

export default CartWidget;
