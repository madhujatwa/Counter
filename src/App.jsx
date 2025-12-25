import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Action from './componentes/Action'
import { useSelector } from 'react-redux'
import Navbar from './componentes/Navbar'
import Login from './componentes/Login'

function App() {

  const count=useSelector((state)=>state.count);
  const isAuthenticated=useSelector((state)=> state.isAuthenticated);

  const user=useSelector(state=>state.user);

  return (
    <>
    <Navbar/>
     <div className='p-4 flex flex-col items-center mt-16 justify-center gap-2'>
      <h1 className='text-2xl font-semibold'>Hello world App</h1>
      <h1 className='text-2xl font-semibold'>Counter:{count}</h1>
      <Action/>
      <div className='mt-3'>
        {
          isAuthenticated? <h1 className='text-green-400'>User is Authenticate</h1>: <h1 className='text-red-600'>User is not Authneticated</h1>
        }
        {
          user && (
            <>
            
            <h1 className=' text-2xl font-semifont'>Hello, {user.name}</h1>
               <h1 className=' text-2xl font-semifont'>Your Contact me, {user.email}</h1>

            </>
          )
        }
      </div>
      <Login/>
     </div>
    </>
  )
}

export default App
