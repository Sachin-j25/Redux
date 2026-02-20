import React from 'react'
import { orderPizza } from './redux';
import { connect } from 'react-redux';

function PizzaBox(props) {
  console.log(props);
  return (
    <div className='container'>
        <h2 className='text'>Number Of Pizza Base Available - {props.pizzaBase}</h2>
        <button className='btn' onClick={props.orderPizza}>Order Pizza</button>
    </div>
  )
}

//We are passing Redux state to the parameter 
const mapStateToProps=(state)=>{
    return {
      pizzaBase : state.pizzaBase //1000 Pizza from the redux initial state
    }
}

//dispatch action - dispatch passing as a parameter
//Maps actions creators to a prop in a component
const mapDispatchToProps=(dispatch)=>{
    return {
      orderPizza :()=> dispatch(orderPizza())
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(PizzaBox);
