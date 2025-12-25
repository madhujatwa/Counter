import { DECREMENT, INCREMENT, RESET } from "./ActionType"

// increment action
export const increment = () => ({
  type: INCREMENT,
})

// decrement action
export const decrement = () => ({
  type: DECREMENT,
})

// reset action
export const reset = () => ({
  type: RESET,
})
