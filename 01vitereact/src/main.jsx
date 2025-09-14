import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import React from 'react'
function MyApp(){
  return(
    <div>
      <h1>custom App !</h1>
    </div>
  )
}
// const reactElement ={
//         type: 'a',
//         props: {  // props stands for property , its an object basically
//             href:'https://google.com',
//             target: '_blank'
//         },
//         children: 'click me to visit google'
//     }

const anotherElement= ( 
  
  <a href="https://google.com" target="_blank">Visit google </a> 
  
)
const anotheruser= " chai or react";

const reactElement= React.createElement(
  'a',
  {href: 'https://google.com'},
  'click me to visit google',
  anotheruser
)
createRoot(document.getElementById('root')).render(
  
  
    reactElement
   
  
)
   