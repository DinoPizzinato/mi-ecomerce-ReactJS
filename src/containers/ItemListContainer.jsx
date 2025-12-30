import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ItemList from "../components/ItemList";
import { getProducts, getProductsByCategory } from "../data/products";

const ItemListContainer = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { categoryId } = useParams();

  useEffect(() => {
    setLoading(true);

    const fetch = categoryId
      ? getProductsByCategory(categoryId)
      : getProducts();

    fetch
      .then((data) => {
        if (!data || data.length === 0) {
          setItems([]);
          return;
        }

        // 🔁 Repetir productos hasta llegar a 8 (2x4)
        const filled = [];
        while (filled.length < 8) {
          filled.push(data[filled.length % data.length]);
        }

        setItems(filled);
      })
      .finally(() => setLoading(false));
  }, [categoryId]);

  if (loading) return <p>Cargando productos...</p>;
  if (items.length === 0) return <p>No hay productos</p>;

  return <ItemList items={items} />;
};

export default ItemListContainer;
