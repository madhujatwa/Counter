import React from "react"
import { useDispatch } from "react-redux"
import { increment, decrement, reset } from "../redux/counter/action"
import { login } from "../redux/auth/authSlice"
import { logout } from "../redux/auth/authSlice"

function Action() {
  const dispatch = useDispatch()

  return (
    <div className="flex gap-2">
      <button
        onClick={() => dispatch(increment())}
        className="bg-slate-800 py-2 px-4 rounded-md cursor-pointer text-white"
      >
        Increment
      </button>

      <button
        onClick={() => dispatch(decrement())}
        className="bg-slate-800 py-2 px-4 rounded-md cursor-pointer text-white"
      >
        Decrement
      </button>

      <button
        onClick={() => dispatch(reset())}
        className="bg-slate-800 py-2 px-4 rounded-md cursor-pointer text-white"
      >
        Reset
      </button>

      <button
        onClick={() => dispatch(login(
          {
            name: "radha",
            email: "shree@gmail.com"
          }
        ))}
        className="bg-slate-800 py-2 px-4 rounded-md cursor-pointer text-white"
      >
        Login
      </button>
      <button
        onClick={() => dispatch(logout())}
        className="bg-slate-800 py-2 px-4 rounded-md cursor-pointer text-white"
      >
        Logout
      </button>



    </div>
  )
}

export default Action
