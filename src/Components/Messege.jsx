import { useContext } from "react";
import { ItemList } from "../store/itemsList";

const Messege = () => {
  const { bagItems } = useContext(ItemList);
  return (
    bagItems.length === 0 && (
      <h1 className="Massege">
        Hey,its feel so light <p></p>
      </h1>
    )
  );
}

export default Messege;