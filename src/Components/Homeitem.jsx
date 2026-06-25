import { useContext } from "react";
import { ItemList} from "../store/itemsList";


const Homeitem = ({ item }) => {
    const { addToBag } = useContext(ItemList);
    return (
        <div className="item-container">
          <img className="item-img" src={item.image} alt="item_image" />
          <div className="detail">
            <div className="rating">
              {item.rating.stars} ⭐ <span className="line">|</span>{" "}
              {item.rating.count}
            </div>
            <div className="company-name">{item.company}</div>
            <div className="item-name">{item.item_name}</div>
            <div className="price">
              <span className="curr-price">Rs{item.current_price}</span>
              <span className="old-price">Rs{item.original_price}</span>
              <span className="discount">
                ({item.discount_percentage}% OFF)
              </span>
            </div>
          </div>
          <button onClick={() => addToBag(item)} className="btn-add">
            Add To Bag
          </button>
        </div>
    );
}

export default Homeitem;