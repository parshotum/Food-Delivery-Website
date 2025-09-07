import { useContext } from "react";
import { assets } from "../../assets/frontend_assets/assets";
import "./FoodItem.css";
import { Plus, X } from "lucide-react";
import { StoreContext } from "../../context/StoreContext";

const FoodItem = ({ id, name, price, description, image }) => {
  const {cartItems, addToCart, removeFromCart , url} = useContext(StoreContext);

  return (
    <div className="food-item">
      <div className="food-item-img-container">
        <img className="food-item-image" src={`${url}/images/`+image} alt="" />
        {!cartItems[id] ? 
          <Plus
            className="add"
            onClick={() => addToCart(id)}
          />
         : 
          <div className="food-item-counter">
            <X onClick={()=>removeFromCart(id)} className="decrease" />
            <p>{cartItems[id]}</p>
            <Plus className="increase" onClick={()=>addToCart(id)} />
              
          </div>
        }
      </div>
      <div className="food-item-info">
        <div className="food-item-name-rating">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="" />
        </div>
        <p className="food-item-desc">{description}</p>
        <p className="food-item-price">${price}</p>
      </div>
    </div>
  );
};

export default FoodItem;
