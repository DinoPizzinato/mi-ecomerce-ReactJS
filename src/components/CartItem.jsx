const CartItem = ({ id, title, price, quantity, onRemove }) => {
  const subtotal = price * quantity;

  return (
    <article className="cart-item">
      <div className="cart-item-info">
        <h4>{title}</h4>
        <p>Cantidad: {quantity}</p>
        <p>Precio: ${price}</p>
        <p>
          <strong>Subtotal:</strong> ${subtotal}
        </p>
      </div>

      <button onClick={() => onRemove(id)}>Eliminar</button>
    </article>
  );
};

export default CartItem;
