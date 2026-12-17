const App = () => {

const user = {
  name : "prince",
  age : 21,
  location : "Banswara"
}

localStorage.setItem('user',JSON.stringify(user))
const usera = JSON.parse(localStorage.getItem('user'))
console.log(usera)


   return (
     <div>
       
     </div>
   )
 }
 
 export default App
 