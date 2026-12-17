import { useEffect } from "react"
import { useState } from "react"

const App = () => {
  
const [num, setNum] = useState(0)
const [num2, setNum2] = useState(100)


// useEffect -> it is a built-in Hook that lets you synchronize a component with an external system and handle "side effects" in functional components

 useEffect(function(){
  console.log('useEffect running.....');
 },[num]); 
  
  return (
    <div>
      <h1>num is {num} </h1>
      <h1>num2 is {num2} </h1>
        
      <button
      onMouseEnter={()=>{
        setNum(num+1)
      }}
      
      onMouseLeave={()=>{
        setNum2(num2+10)
        
      }}
      >Hover</button>
    </div>
  )
}

export default App
