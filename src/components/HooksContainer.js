import { useSelector, useDispatch } from "react-redux";
import { orderPizza } from "./redux";

function HookContainer(props) {
    //Redux state we are passing as a parameter in useSelector hook
    const pizzaBase=useSelector(state => state.pizza.pizzaBase);
    //state.pizza.pizzaBase --> It is passing like this because we bind in the root reducer. Because we are using combineReducers.
    //state.pizzaBase --> In simple way if we are not using combineReducers
    const dispatch=useDispatch();
  return (
    <div className='container'>
        <h2 className='text'>Number Of Pizza Base Available - {pizzaBase}</h2>
        <button className='btn' onClick={()=>dispatch(orderPizza())}>Order Pizza</button>
    </div>
  )
}


export default HookContainer;
