import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './components/Header';
import Footer from './components/Footer';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import AddProduct from './pages/AddProduct';
import EditProduct from './pages/EditProduct';
import { ToastContainer } from 'react-toastify';

function App() {
 

  return (
    <>
    <Header/>
      <Routes>
        <Route path='/' element ={<Home/>}/>
        <Route path='/add' element ={<AddProduct/>}/>
        <Route path='/edit/:id' element ={<EditProduct/>}/>
      </Routes>

    <Footer/>
    <ToastContainer theme='colored' position='top-center' autoClose={2000} />
     
    </>
  )
}

export default App
