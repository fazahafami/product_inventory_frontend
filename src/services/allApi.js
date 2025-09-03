import { commonApi } from "./commonApi"
import { serverUrl } from "./serverUrl"

//to get all products
export const getAllProductsApi = async (searchKey)=>{
    return await commonApi('GET',`${serverUrl}/get-products?search=${searchKey}`)
}

//to add products
export const addProductApi = async (reqBody)=>{
    return await commonApi('POST',`${serverUrl}/add-products`,reqBody)
}

//get product by id
export const getAProductApi = async (id)=>{
    return await commonApi('GET',`${serverUrl}/product/${id}`)
}

//to update a product
export const updateProductApi = async (id,reqBody)=>{
    return await commonApi('PUT',`${serverUrl}/product-update/${id}`,reqBody)
}

//to delete a product
export const deleteProductApi = async (id)=>{
    return await commonApi('DELETE',`${serverUrl}/product-delete/${id}`)
}