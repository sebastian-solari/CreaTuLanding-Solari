import Item from "./Item";
import "./ItemList.css";

const ItemList = ({ items }) => {
  return (
    <div className="item-grid">
      {items.map(item => (
        <Item key={item.id} {...item} />
      ))}
    </div>
  );
};

export default ItemList;
