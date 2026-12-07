import Card from './Components/card.jsx'
const App = () => {
  return (
    <div className="parent">
      
      <Card user = 'Prince' age = {18} img='https://images.unsplash.com/photo-1529665253569-6d01c0eaf7b6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' />
      <Card user = 'Shubh' age = {30} img='https://images.unsplash.com/photo-1796399134737-26235675c6ac?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'/>
      <Card user = 'Parth' age = {23} img='https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'/>
      
    </div>
  )
}

export default App
