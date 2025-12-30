import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cart, removeItem, clearCart, totalPrice, totalQuantity } = useCart();

  if (!cart || cart.length === 0) {
    return (
      <div style={{ textAlign: "center" }}>
        <h2>Carrito</h2>
        <p>Carrito vacío.</p>
        <Link to="/">Volver al catálogo</Link>
      </div>
    );
  }

  return (
    <div style={{ width: "100%", maxWidth: 900 }}>
      <h2>Carrito</h2>

      {cart.map((p) => (
        <div
          key={p.id}
          style={{
            display: "flex",
            gap: "1rem",
            alignItems: "center",
            padding: "1rem",
            background: "#2a2a2a",
            borderRadius: 12,
            marginBottom: "1rem",
          }}
        >
          {p.image && (
            <img
              src={p.image}
              alt={p.title}
              style={{
                width: 80,
                height: 80,
                objectFit: "cover",
                borderRadius: 10,
              }}
            />
          )}

          <div style={{ flex: 1 }}>
            <strong>{p.title}</strong>
            <div>Cantidad: {p.quantity}</div>
            <div>Precio: ${Number(p.price).toLocaleString("es-AR")}</div>
            <div>
              Subtotal: $
              {(Number(p.price) * Number(p.quantity)).toLocaleString("es-AR")}
            </div>
          </div>

          <button onClick={() => removeItem(p.id)}>Eliminar</button>
        </div>
      ))}

      <hr style={{ margin: "1rem 0" }} />

      <p>
        <strong>Total unidades:</strong> {totalQuantity}
      </p>
      <p>
        <strong>Total:</strong> ${Number(totalPrice).toLocaleString("es-AR")}
      </p>

      <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
        <button onClick={clearCart}>Vaciar carrito</button>
        <Link to="/checkout" className="item-action">
          Ir a checkout
        </Link>
      </div>
    </div>
  );
};

export default Cart;
