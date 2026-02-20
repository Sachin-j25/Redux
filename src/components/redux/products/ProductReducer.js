import { FETCH_ERROR, FETCH_REQUEST, FETCH_SUCCESS } from "./ProductTypes"


const initialState = {
    loading : false,
    products : [],
    error : false
}

const productReducer = (state = initialState, action)=>{
    switch(action.type){
        case FETCH_REQUEST : return {
            ...state,
            loading : true
        }

        case FETCH_SUCCESS : return {
            ...state,
            loading : false,
            products : action.payload  //Line No 11 from productaction
        }

        case FETCH_ERROR : return {
            ...state,
            loading : false,
            error : action.payload  //Line No 21 from productaction
        }

        default : return state
    }
}

export default productReducer;