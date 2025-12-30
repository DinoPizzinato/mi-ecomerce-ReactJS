import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Checkout = () => {
  const { cart, totalPrice, clearCart } = useCart();
  const [orderId, setOrderId] = useState(null);

  const confirm = () => {
    const id = `ORDER-${Date.now()}`;
    setOrderId(id);
    clearCart();
  };

  if (cart.length === 0 && !orderId) {
    return (
      <div style={{ textAlign: "center" }}>
        <h2>Checkout</h2>
        <p>No hay productos para comprar.</p>
        <Link to="/">Volver al catálogo</Link>
      </div>
    );
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Checkout</h2>

      {orderId ? (
        <>
          <p>✅ Compra confirmada.</p>
          <p>
            <strong>ID de orden:</strong> {orderId}
          </p>
          <Link to="/">Volver al inicio</Link>
        </>
      ) : (
        <>
          <p>
            Total a pagar:{" "}
            <strong>${Number(totalPrice).toLocaleString("es-AR")}</strong>
          </p>
          <button onClick={confirm}>Confirmar compra</button>
        </>
      )}
    </div>
  );
};

export default Checkout;
