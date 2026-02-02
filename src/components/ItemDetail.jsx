import ItemCount from "./ItemCount";

const ItemDetail = ({ name, price, description }) => {
  return (
    <div style={{ padding: "1rem" }}>
      <h2>{name}</h2>
      <p>{description}</p>
      <p>${price}</p>
      <ItemCount />
    </div>
  );
};

export default ItemDetail;
