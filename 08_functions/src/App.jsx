const App = () => {

 const scroll = (val) =>{
  if(val>0){
    console.log("pluss mee",val)
  }else{
    console.log("Misnuss mee")

  }
 }
  return (
    <div onWheel={
      (elem)=>{
        scroll(elem.deltaY)
      }
      } >
      <div className="page1"></div>
      <div className="page2"></div>
      <div className="page3"></div>
    </div>
  )
}

export default App
