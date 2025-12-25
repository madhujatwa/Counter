import { DECREMENT, INCREMENT, RESET } from "./ActionType";

// initial state
const initialState = {
  count: 0,
};

//base onthe logic
function counterReducer(state = initialState, action) {
  switch (action.type) {
    case INCREMENT:
      return { ...state, count: state.count + 1 };

    case DECREMENT:
      if(state.count<=0)
      {
        alert("not allowed")
        return state;
      }
      return { ...state, count: state.count - 1 };

    case RESET:
      return { ...state, count: 0 };

    default:
      return state;
  }
}

export default counterReducer;
