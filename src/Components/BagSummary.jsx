import { useContext } from "react";
import { ItemList } from "../store/itemsList";

const BagSummary = () => {

    const { bagItems,items } = useContext(ItemList);
  console.log('bagItems,items: ', bagItems, items);
  
  const totalMRP = bagItems.reduce(
    (acc, item) => acc + item.current_price * item.quantity,
    0
  );
 const totalDiscount = bagItems.reduce(
   (acc, item) => acc + (item.discount_percentage || 0),
   0
 );
 const finalPayment = totalMRP - totalDiscount + 99;     
    return (
      <div className="bag-summary">
        <div className="bag-details-container">
          <div className="price-header">PRICE DETAILS ({bagItems.length} Items) </div>
          <div className="price-item">
            <span className="price-item-tag">Total MRP</span>
            <span className="price-item-value">Rs{totalMRP}</span>
          </div>
          <div className="price-item">
            <span className="price-item-tag">Discount on MRP</span>
            <span className="price-item-value priceDetail-base-discount">
              -Rs{totalDiscount}
            </span>
          </div>
          <div className="price-item">
            <span className="price-item-tag">Convenience Fee</span>
            <span className="price-item-value">Rs 99</span>
          </div>
          <hr />
          <div className="price-footer">
            <span className="price-item-tag">Total Amount</span>
            <span className="price-item-value">
              Rs {finalPayment}
            </span>
          </div>
        </div>
        <button className="btn-place-order">
          <div className="css-xjhrni">PLACE ORDER</div>
        </button>
      </div>
    );
}

export default BagSummary;