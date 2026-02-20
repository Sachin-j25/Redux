import React from "react";
import { orderBurger } from "./redux";
import { connect } from "react-redux";


function BurgerBox(props) {
  return (
    <div className='container'>
        <h2 className='text'>Number Of Maharaja Burgers Available - {props.maharajaBurger}</h2>
        <button className='btn' onClick={props.orderBurger}>Order Burger</button>
    </div>
  )
}

//We are passing Redux state to the parameter 
const mapStateToProps=(state)=>{
    return {
      maharajaBurger : state.burger.maharajaBurger  //1000 Pizza from the redux initial state
    }
}

//dispatch action - dispatch passing as a parameter
//Maps actions creators to a prop in a component
const mapDispatchToProps=(dispatch)=>{
    return {
      orderBurger :()=> dispatch(orderBurger())
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(BurgerBox);
