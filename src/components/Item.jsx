import { Link } from "react-router-dom";
import "./Item.css";

const Item = ({ id, name, price }) => {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p className="price">${price}</p>
      <Link to={`/item/${id}`} className="btn">
        Ver detalle
      </Link>
    </div>
  );
};

export default Item;
