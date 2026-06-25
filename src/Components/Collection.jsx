import React, { useContext } from 'react'
import { useParams} from 'react-router-dom'
import { ItemList } from '../store/itemsList';
import Homeitem from './Homeitem';

const Collection = () => {
  const { id } = useParams();
  const { items } = useContext(ItemList);
  const filteredItems = items.filter((i) => i.category === id); 

    console.log('id: ', id);
  return (
    <>
      {/* <div>{JSON.stringify(filteredItems)}</div> */}

      <main>
        <div className="items-container">
          {filteredItems.map((item) => (
            <Homeitem item={item} key={item.id} />
          ))}
        </div>
      </main>
    </>
  );
}

export default Collection