
const App = () => {

const submit = (e)=>{
  e.preventDefault();
  console.log("Form Submited")
}

  return (
    <div>
    <form onSubmit={
      (e)=>{
        submit(e)
      }
    }>
      <input type='text' placeholder='Enter Your name'></input>
      <button>Submit</button>
      </form>      
    </div>
  )
}

export default App
