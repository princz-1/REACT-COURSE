import { useState } from "react";

const App = () => {

const [title, setTitle] = useState('')
  
const submit = (e)=>{
  e.preventDefault();
  console.log("Final Submitted", title)
  setTitle('')
}
  return (
    <div>
    <form onSubmit={
      (e)=>{
        submit(e)
      }
    }>
      <input 
       type='text'
       placeholder="Enter Your Name"
       value={title}
       onChange={(e)=>{
        setTitle(e.target.value)
       }}
       >
       </input>
        
      <button>Submit</button>
      </form>      
    </div>
  )
}

export default App
