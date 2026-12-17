import axios from 'axios'
import { useState } from 'react'
const App = () => {




// OPTION - 1  
// const get = async () =>{
//   const response =  await fetch('https://jsonplaceholder.typicode.com/users')
//   const data = await response.json()
//   console.log(data);
// }


// OPTION - 2 Using axios -> Axios is a popular, promise-based HTTP client library used in React to communicate with APIs and servers without reloading the page.

// const get = async () => {
//   const {data} =  await axios.get('https://jsonplaceholder.typicode.com/users')

//   console.log(data);
  
// }

const [data, setData] = useState([])

const get =  async () => {
  const response = await axios.get('https://jsonplaceholder.typicode.com/users')

  setData(response.data);
 
}


  return (
    <div>
    <button onClick={get}>Get Data </button>
    <div>
      {data.map(function(elem,idx){
        return  <h3>Hello {idx+1} {elem.name} </h3>
      })}
      
      </div>    
    </div>
  )
}

export default App
