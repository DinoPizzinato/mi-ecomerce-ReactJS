import { useState } from "react";
import { Link } from "react-router-dom";
import ItemCount from "./ItemCount";
import { useCart } from "../context/CartContext";

const ItemDetail = ({
  id,
  title,
  description,
  price,
  stock,
  image,
  category,
}) => {
  const [cantidad, setCantidad] = useState(0);
  const { addItem } = useCart();

  const handleAdd = (count) => {
    setCantidad(count);
    addItem({ id, title, price, image, category }, count);
  };

  return (
    <div className="item-detail">
      <h2>{title}</h2>

      {image && (
        <div
          className="item-media"
          style={{ margin: "1rem auto", maxWidth: 420 }}
        >
          <img src={image} alt={title} />
        </div>
      )}

      <p className="item-detail-description">{description}</p>

      <p className="item-detail-price">
        <strong>Precio:</strong> ${Number(price).toLocaleString("es-AR")}
      </p>

      {stock === 0 && <p style={{ marginTop: "1rem" }}>Sin stock disponible</p>}

      {cantidad === 0 ? (
        <ItemCount stock={stock} initial={1} onAdd={handleAdd} />
      ) : (
        <div style={{ marginTop: "1.2rem" }}>
          <p className="item-detail-added">
            ✔ Agregaste {cantidad} unidad(es) al carrito
          </p>
          <Link className="item-action" to="/cart">
            Ir al carrito
          </Link>
        </div>
      )}
    </div>
  );
};

export default ItemDetail;
