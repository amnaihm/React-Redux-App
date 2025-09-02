import { ADD_ITEM, DELETE_ITEM } from "../actionTypes/actionTypes";

const initialState = {
    num_of_items : 0
}

const cartReducer = (state = initialState, action) => {
    switch(action.type){
        case ADD_ITEM:
            return{
            ...state,
            num_of_items : state.num_of_items + 1
        }

        case DELETE_ITEM:
            return{
                ...state,
                num_of_items : state.num_of_items -1
        }

        default:
            return state;
    }
}

export default cartReducer