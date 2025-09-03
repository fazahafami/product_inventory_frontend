import { faPen, faTrash } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { deleteProductApi, getAllProductsApi } from '../services/allApi'
import { toast } from 'react-toastify'
import { Button, Modal } from 'react-bootstrap'

function Home() {
  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [searchkey, setsearchkey] = useState('')
  const [tempArray, settempArray] = useState([])
 
  const [selectedProduct, setselectedProduct] = useState({})

  const [productDetails, setProductDetails] = useState({
    productName: "", productId: "", price: "", quantity: "", category: ""
  })
  const [deleteStatus, setdeleteStatus] = useState({})
  //console.log(productDetails);
  //console.log(searchkey);
  
  


  //function to get all products
  const getAllProducts = async () => {
    const result = await getAllProductsApi(searchkey)
    //console.log(result);
    if (result.status == 200) {
      setProductDetails(result.data)
      settempArray(result.data)
    }
    else {
      alert('Something went wrong!');

    }

  }

  //to delete a product
const handleDelete= async()=>{
   handleClose();
 const result = await deleteProductApi(selectedProduct._id)
// console.log(result);
 if(result.status == 200){
  toast.success('Delete Successfull!')
  setdeleteStatus(result.data)
 }
 else if(result.status == 401){
  toast.error(result.response.data)
 }
 else{
  alert('Something went wrong!')
 }
 
}

//to filter categories
const filter = (data)=>{
  if(data == 'no-filter'){
    setProductDetails(tempArray)
  }
  else{
    setProductDetails(tempArray.filter((item)=>item.category.toLowerCase() == data.toLowerCase()))
  }
}



  useEffect(() => {
    getAllProducts()
  }, [deleteStatus,searchkey])

  return (
    <div>
      <div className='container'>
        <div className='row py-5'>
          <div className="d-flex text-center py-3 mb-3">
            <input type='text' value={searchkey} onChange={(e)=>{setsearchkey(e.target.value)}} className='form-control w-25' placeholder='Search' />
            <button type='button' className='btn btn-success'>Search</button>
          </div>
          <div className="col-md-2">

            <h4>Filters</h4>

            <div className="mt-3">
              <input type="radio" id='Clothes'onClick={()=>filter('Clothes')}  name='filter' />
              <label htmlFor="Clothes" className='ms-3'>Clothes</label>
            </div>
            <div className="mt-3">
              <input type="radio" id='Electronics' onClick={()=>filter('Electronics')} name='filter' />
              <label htmlFor="Electronics" className='ms-3'>Electronics</label>
            </div>
            <div className="mt-3">
              <input type="radio" id='Stationary' onClick={()=>filter('Stationary')} name='filter' />
              <label htmlFor="Stationary" className='ms-3'>Stationary</label>
            </div>
            <div className="mt-3">
              <input type="radio" id='Home Appliances' onClick={()=>filter('Home Appliances')} name='filter' />
              <label htmlFor="Home Appliances" className='ms-3'>Home Appliances</label>
            </div>
            <div className="mt-3">
              <input type="radio" id='Food' onClick={()=>filter('Food')} name='filter' />
              <label htmlFor="Food" className='ms-3'>Food</label>
            </div>
            <div className="mt-3">
              <input type="radio" id='Other' onClick={()=>filter('Other')} name='filter' />
              <label htmlFor="Other" className='ms-3'>Other</label>
            </div>
            <div className="mt-3">
              <input type="radio" id='no-filter' onClick={()=>filter('no-filter')} name='filter' />
              <label htmlFor="no-filter" className='ms-3'>no-filter</label>
            </div>


          </div>
          <div className="col-md-10">
            <table className='table table-light table-striped table-bordered'>
              <thead className='table-dark'>
                <tr >
                  <th>Sl.No</th>
                  <th>Name</th>
                  <th>Id</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Category</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {productDetails?.length > 0 ?
                  productDetails?.map((item, index) => (
                    <tr key={index}>
                      <td>{index+1}</td>
                      <td>{item?.productName}</td>
                      <td>{item?.productId}</td>
                      <td>{item?.price}</td>
                      <td>{item?.quantity}</td>
                      <td>{item?.category}</td>
                      <td>
                        <Link to={`/edit/${item?._id}`}> <button className='btn btn-warning btn-sm'><FontAwesomeIcon icon={faPen} /></button></Link>
                        <button type='button' onClick={()=>{setselectedProduct(item);handleShow()}} className='btn btn-danger btn-sm ms-4'><FontAwesomeIcon icon={faTrash} /></button>
                      </td>
                    </tr>
                  ))

                  :
                  <tr>
                    <td colSpan={6} className='text-center'>No Products Found</td>
                  </tr>}
              </tbody>
            </table>
          </div>
        </div>
      </div>

{/* modal for delete confirmation */}
<Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Delete</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to delete <strong>{selectedProduct.productName}</strong>?
</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            No
          </Button>
          <Button variant="primary" onClick={handleDelete}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>


    </div>

  )
}

export default Home