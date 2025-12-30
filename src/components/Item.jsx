import { Link } from "react-router-dom";

const imagesByCategory = {
  remeras: [
    "/img/remeras/remera1.jpg",
    "/img/remeras/remera2.jpg",
    "/img/remeras/remera3.jpg",
    "/img/remeras/remera4.jpg",
    "/img/remeras/remera5.jpg",
    "/img/remeras/remera6.jpg",
    "/img/remeras/remera7.jpg",
    "/img/remeras/remera8.jpg",
  ],
  pantalones: [
    "/img/pantalones/pantalon1.jpg",
    "/img/pantalones/pantalon2.jpg",
    "/img/pantalones/pantalon3.jpg",
    "/img/pantalones/pantalon4.jpg",
    "/img/pantalones/pantalon5.jpg",
    "/img/pantalones/pantalon6.jpg",
    "/img/pantalones/pantalon7.jpg",
    "/img/pantalones/pantalon8.jpg",
  ],
  zapatillas: [
    "/img/zapatillas/zapatilla1.jpg",
    "/img/zapatillas/zapatilla2.jpg",
    "/img/zapatillas/zapatilla3.jpg",
    "/img/zapatillas/zapatilla4.jpg",
    "/img/zapatillas/zapatilla5.jpg",
    "/img/zapatillas/zapatilla6.jpg",
    "/img/zapatillas/zapatilla7.jpg",
    "/img/zapatillas/zapatilla8.jpg",
  ],
};

const getImageByIndex = (category, index) => {
  const list = imagesByCategory[category];
  if (!list) return "/img/producto.jpg";

  return list[index % list.length];
};

const Item = ({ id, title, price, category, index }) => {
  const imgSrc = getImageByIndex(category, index);

  return (
    <div className="item-card">
      <div className="item-media">
        <img src={imgSrc} alt={title} loading="lazy" />
      </div>

      <h3 className="item-title">{title}</h3>

      <p className="item-price">${Number(price).toLocaleString("es-AR")}</p>

      <Link className="item-action" to={`/item/${id}`}>
        agregar al carrito
      </Link>
    </div>
  );
};

export default Item;
