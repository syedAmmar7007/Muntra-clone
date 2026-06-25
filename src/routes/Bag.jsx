import { useContext } from "react";
import Bagitem from "../Components/Bagitem";
import BagSummary from "../Components/BagSummary";
import { ItemList } from "../store/itemsList";
import Messege from "../Components/Messege";

const Bag = () => {
  const { bagItems } = useContext(ItemList);

  return (
    <main>
      <div className="bag-page">
        <div className="bag-items-container">
          {bagItems.map((item) => (
            <Bagitem item={item} key={item.id} />
          ))}
          <Messege></Messege>
        </div>
        <BagSummary />
      </div>
    </main>
  );
};

export default Bag;

    // const { items } = useContext(ItemList);
    // return (
    // <main>
    //     <div className="bag-page">
    //             <div className="bag-items-container">
    //                 <Bagitem item={items}
    //                 key={items.id}/>
    //         </div>
    //         <BagSummary/>
    //     </div>
    //     </main>
    // )
