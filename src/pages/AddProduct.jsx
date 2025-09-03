import React, { useState } from 'react'
import { addProductApi } from '../services/allApi';
import { toast } from 'react-toastify';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBackward } from '@fortawesome/free-solid-svg-icons';

function AddProduct() {
  const [productDetails, setProductDetails] = useState({
      productName: "", productId: "", price: "", quantity: "", category: ""
    })
    //console.log(productDetails);

    //reset button
    const handleReset = ()=>{
      setProductDetails({productName: "", productId: "", price: "", quantity: "", category: ""})
    }

    //add product function
    const addProduct = async ()=>{
      const result = await addProductApi(productDetails)
      //console.log(result);
      if(result.status ==200){
        toast.success('Product added successfully!')
        handleReset()
      }
      else if(result.status==401){
        toast.warning(result.response.data)
      }
       else if(result.status==400){
        toast.warning(result.response.data)
      } 
      else if(result.status==500){
        alert('Something went wrong!')
        handleReset()
      }
      
    }
  return (
    <div>
      <div className="container d-flex justify-content-center align-item-center p-5">
        <div className=" bg-secondary-subtle p-5 shadow w-50 justify-content-center align-item-center">
          <h4 className='fs-4 text-center'>Add Product Form</h4>

          <div className="row mt-4">
            <div className='d-flex mb-3'>
              <input type="text" value={productDetails.productId} onChange={(e)=>{setProductDetails({...productDetails,productId:e.target.value})}} placeholder='Product ID' className='form-control' />
            </div>
             <div className='d-flex mb-3'>
              <input type="text" value={productDetails.productName} onChange={(e)=>{setProductDetails({...productDetails,productName:e.target.value})}} placeholder='Product Name' className='form-control' />
            </div>
             <div className='d-flex mb-3'>
              <input type="number" value={productDetails.price} onChange={(e)=>{setProductDetails({...productDetails,price:e.target.value})}} placeholder='Price' className='form-control' />
            </div>
             <div className='d-flex mb-3'>
              <input type="number" value={productDetails.quantity} onChange={(e)=>{setProductDetails({...productDetails,quantity:e.target.value})}} placeholder='Quantity' className='form-control' />
            </div>
             <div className='d-flex mb-3'>
              <select className='form-select' value={productDetails.category}
              onChange={(e)=>{setProductDetails({...productDetails,category:e.target.value})}}>
                <option value={''}>Choose Category</option>
                <option value='Clothes'>Clothes</option>
                <option value='Electronics'>Electronics</option>
                <option value='Stationary'>Stationary</option>
                <option value='Home Appliances'>Home Appliances</option>
                <option value='Food'>Food</option>
                <option value='Other'>Other</option>
              </select>
            </div>
             <div className='d-flex mt-4'>
              <button type='button' onClick={handleReset} className='btn btn-warning w-50 me-4'>Reset</button>
              <button type='button' onClick={addProduct} className='btn btn-success w-50'>Add Product</button>
            </div>
          </div>
        </div>
       
      </div>
    </div>
  )
}

export default AddProduct