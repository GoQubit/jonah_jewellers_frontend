
import { product_url } from "@/lib/apiUrls/urlConstants"
import axiosInstance from "@/lib/axiosInstances/axiosInstance"

// get all products api =====>>
export const getAllProductsApi = async (params?: any) => {
  try {

    const parameters: any = {};
    // Iterate over all keys in the params object
    for (const key in params) {
      if (params[key]) {
        parameters[key] = params[key];
      }
    }

    const response = await axiosInstance.get(`${product_url}`, {
      params: parameters
    })
    return response
  } catch (error) {
    return
  }
}


// get single product api
export const getSingleProductApi = async (product_id: string, params?: any) => {
  try {
    const response = await axiosInstance.get(`${product_url}/${product_id}`, {
      params: params
    })
    return response
  } catch (error: any) {
    // Return the response (e.g. 404) so callers can tell "gone" from "offline"
    return error?.response
  }
}


// create a product api
export const createProductApi = async (payload: any) => {
  try {
    const response = await axiosInstance.post(`${product_url}`, payload)
    return response
  } catch (error: any) {
    throw new Error(error?.response?.data?.message || error?.message)
  }
}

// update single product api
export const updateProductApi = async (product_id: string, payload: any) => {
  try {
    const response = await axiosInstance.put(`${product_url}/${product_id}`, payload)
    return response
  } catch (error: any) {
    throw new Error(error?.response?.data?.message || error?.message)
  }
}

// delete product api
export const deleteProductApi = async (product_id: string) => {
  try {
    const response = await axiosInstance.delete(`${product_url}/${product_id}`)
    return response
  } catch (error: any) {
    throw new Error(error?.response?.data?.message || error?.message)
  }
}


// get product tags api =====>>
export const getProductTagsApi = async (params?: any) => {
  try {

    const parameters: any = {};
    // Iterate over all keys in the params object
    for (const key in params) {
      if (params[key]) {
        parameters[key] = params[key];
      }
    }

    const response = await axiosInstance.get(`${product_url}/tags`, {
      params: parameters
    })
    return response
  } catch (error) {
    return
  }
}