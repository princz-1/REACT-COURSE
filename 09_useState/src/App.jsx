import { useState } from "react"


const App = () => {
  const [count, setCount] = useState(0)
  
  return (
    <>
      
     <main className="counter-page">
        <section className="counter-card" aria-label="Counter">
          <p className="counter-label">Counter</p>
          <h1 className="counter-value" aria-live="polite">{count}</h1>
          <div className="counter-controls">
            <button className="counter-button" onClick={

              () => setCount(count - 1)

              } aria-label="Decrease counter">−</button>
              
            <button className="counter-button" onClick={

              () => setCount(count + 1)
              
              } aria-label="Increase counter">+</button>
          </div>
        </section>
      </main>
    </>
  )
}

export default App
