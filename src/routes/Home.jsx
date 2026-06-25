import {useContext } from "react";
import Homeitem from "../Components/Homeitem";
import { ItemList } from "../store/itemsList";
import Container from "../Components/Container";

const Home = () => {
  const { items } = useContext(ItemList);
  return (
    <main>
      <Container></Container>
      <div className="items-container">
        {items.map((item) => (
          <Homeitem item={item} key={item.id} />
        ))}
      </div>
    </main>
  );
}

export default Home;