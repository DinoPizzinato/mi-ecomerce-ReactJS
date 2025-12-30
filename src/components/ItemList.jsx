import Item from "./Item";

const ItemList = ({ items }) => {
  return (
    <section className="item-list">
      {items.map((item, index) => (
        <Item key={`${item.id}-${index}`} {...item} index={index} />
      ))}
    </section>
  );
};

export default ItemList;
