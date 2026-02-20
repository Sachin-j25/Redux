import React, { useEffect } from 'react';
import { fetchProducts } from './redux';
import {connect, useDispatch, useSelector} from 'react-redux';

//V1 Using mapStateToProps amd mapDispatchToProps

// function ProductsContainer({productsData,fetchProducts}) {
//   useEffect (()=>{
//     fetchProducts()
//   },[])
//   return (
//     <div>
//       {productsData.loading && <h4>Loading Product Data .... Please Wait !!!!</h4>}
//       {productsData.error && <h4>{productsData.error}</h4>}
//       {productsData.products && productsData.products.length > 0 && (
//         <ul>
//           {productsData.products.map((product, index) => (
//             <li key={index}>{product}</li>
//           ))}
//         </ul>
//       )}
//     </div>
//   )
// }

// const mapStateToProps = state=>{
//   return {
//     productsData : state.product
//   }
// }

// const mapDispatchToProps = dispatch=>{
//   return {
//     fetchProducts:()=>dispatch(fetchProducts())
//   }
// }

//export default connect(mapStateToProps, mapDispatchToProps)(ProductsContainer)

//Version 2 --> Using useSelector and useDispatch
function ProductsContainer() {
  const productsData = useSelector(state => state.product);
  const dispatch = useDispatch();
  //state.product --> This is matching with the key as we declared in the roort reducer

  useEffect (()=>{
    dispatch(fetchProducts())
  },[])
  return (
    <div>
      {productsData.loading && <h4>Loading Product Data .... Please Wait !!!!</h4>}
      {productsData.error && <h4>{productsData.error}</h4>}
      {productsData.products && productsData.products.length > 0 && (
        <ul>
          {productsData.products.map((product, index) => (
            <li key={index}>{product}</li>
          ))}
        </ul>
      )}
    </div>
  )
}


export default ProductsContainer;
