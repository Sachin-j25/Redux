import { FETCH_ERROR, FETCH_REQUEST, FETCH_SUCCESS } from "./ProductTypes";
import axios from 'axios';


export const fetchRequest =()=>{
    return {
        type : FETCH_REQUEST
    }
}

export const fetchSuccess=(products)=>{
     return {
        type : FETCH_SUCCESS,
        payload : products //Whatever data we will receive from the the API that we are assigning to the payload
    }
}

export const fetchError=(error)=>{
    return {
        type : FETCH_ERROR,
        payload : error //Whatever error we will receive from the the API that we are assigning to the payload
    }
}

//In This product action we defined the action creator which is not pure function
export const fetchProducts=()=>{
    return (dispatch)=>{
        dispatch(fetchRequest());
        axios.get('https://fakestoreapi.com/products').then(
            response => {
              const products = response.data.map(product=>product.title);
              dispatch(fetchSuccess(products));
            }
        ).catch(err=>{
            const errorMessage = err.message;
            dispatch(fetchError(errorMessage));
        })
    }
}