import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ItemDetail from "../components/ItemDetail";
import { getProductById } from "../data/products";

const ItemDetailContainer = () => {
  const { itemId } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    getProductById(String(itemId))
      .then((res) => {
        setItem(res || null);
      })
      .finally(() => setLoading(false));
  }, [itemId]);

  if (loading) return <p>Cargando producto...</p>;

  if (!item) return <p>Producto no encontrado.</p>;

  return <ItemDetail {...item} />;
};

export default ItemDetailContainer;
