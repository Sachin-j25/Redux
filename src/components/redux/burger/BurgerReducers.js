import { ORDER_BURGER } from './BurgerTypes';

const initialState = {
    maharajaBurger : 500
}

const burgerReducer=(state = initialState, action)=>{
    switch(action.type){
        case ORDER_BURGER : return {
            ...state,
            maharajaBurger : state.maharajaBurger - action.payload 
        }

        default : return state
    }
}

export default burgerReducer;