import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [counter, setCounter]  =useState(15)
  // let counter= 5;
  const addvValue =()=>{
    console.log("clicked", counter);
    counter+=1;
    setCounter(counter);
    // setCounter(prevCounter=> prevCounter+1)
    // setCounter(prevCounter=> prevCounter+1)
    
  }
  const removeValue=()=>{
    setCounter(counter-1)
  }
  return (
    <>
     <h1>Chai or react </h1>
     <h2>Counter value: {counter}</h2>
     <button onClick={addvValue}>Add value </button>
     <br/>
    <button onClick={removeValue}>remove value </button>
    </>

  )
    }                                     

export default App
