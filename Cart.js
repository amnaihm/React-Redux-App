import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { add_item, delete_item } from '../actions/cartAction';

const Cart = () => {
  const state = useSelector((state) => state)
  const dispatch = useDispatch();
  return (
    <div className='App'>
        <h2 className='heading'>Number of items in the cart: {state.num_of_items} </h2>
            <button className='addbtn' onClick={() =>{dispatch(add_item())}} >Add item to the cart</button>
            <button disabled = {state.num_of_items>0 ?  false : true} className='delbtn' onClick={() => {dispatch(delete_item())}} >Delete item from the cart</button>
    </div>
  )
}

export default Cart