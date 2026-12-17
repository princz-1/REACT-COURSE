import { useState } from "react"

const App = () => {
const [num, setNum] = useState({name:"Prince", age:21});

const btnClick = ()=>{
  const newNum = {...num}
  newNum.name = "Shubh"
  newNum.age = 20
  setNum(newNum)
}

  return ( 
    <div>
      <h1>{num.name}, {num.age} </h1>
      <button onClick={btnClick}>CLick Me</button>
    </div>
  )
}

export default App
