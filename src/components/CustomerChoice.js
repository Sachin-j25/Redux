import React, {useState} from "react";
import { orderBurger } from "./redux";
import { connect } from "react-redux";


function CustomerChoice(props) {
    const [number, setNumber] = useState(1);
  return (
    <div className='container'>
        <h2 className='text'>Number Of Maharaja Burgers Available - {props.maharajaBurger}</h2>
        <input type="text" className="input-field" placeholder="Enter Your Choice Number"
        value={number} onChange={e=>setNumber(e.target.value)}></input>
        <br></br>
        <button className='btn' onClick={()=>props.orderBurger(number)}>Order Burger</button>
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
      orderBurger :(number)=> dispatch(orderBurger(number))
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(CustomerChoice);
