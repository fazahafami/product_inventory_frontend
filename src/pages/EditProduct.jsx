import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { getAProductApi, updateProductApi } from '../services/allApi';
import { toast } from 'react-toastify';

function EditProduct() {
    const [productDetails, setProductDetails] = useState({
        productName: "", productId: "", price: "", quantity: "", category: ""
      })
       const [initialproductDetails, setinitialProductDetails] = useState({
        productName: "", productId: "", price: "", quantity: "", category: ""
      })
      const {id} = useParams()
      const navigate = useNavigate()
      //console.log(id);
      
      //console.log(productDetails);
  
      //reset button
      const handleReset = ()=>{
        setProductDetails(initialproductDetails)
      }

      //get a product
      const viewAProduct = async ()=>{
        const result = await getAProductApi(id)
        //console.log(result);
        if(result.status == 200){
          setProductDetails(result.data)
          setinitialProductDetails(result.data)
        }
        else if (result.status ==401){
          toast.error(result.response.data)
          
        }
        else{
          alert('Something went wrong!');
          
        }
        
      }

      //update the product
      const handleUpdate = async()=>{
        const result = await updateProductApi(id,productDetails)
        //console.log(result);
        if(result.status ==200){
                toast.success('Product Updated successfully!')
                await viewAProduct()
                setTimeout(() => {
                  navigate('/')
                }, 2500);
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

      useEffect(()=>{
        viewAProduct()
      },[])


  return (
     <div>
      <div className="container d-flex justify-content-center align-item-center p-5">
        <div className="bg-secondary-subtle p-5 shadow w-50 justify-content-center align-item-center">
          <h4 className='fs-4 text-center'>Edit Product Form</h4>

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
              <button type='button' onClick={handleUpdate} className='btn btn-success w-50'>Update Product</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EditProduct