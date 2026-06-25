import '../index.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Footer from '../Components/Footer';
import Header from '../Components/Header'
import {Outlet} from 'react-router-dom';
import { ItemProvider } from '../store/itemsList';

function App() {
  return (
    <ItemProvider>
      <Header />
      <Outlet />
      <Footer />
    </ItemProvider>
  );
}

export default App
