import './App.css'
import DancingCat from './components/DancingCat'

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1>🐱 Dancing Cat</h1>
        <p>Welcome to the Dancing Cat Animation!</p>
      </header>
      <main className="app-main">
        <DancingCat />
      </main>
    </div>
  )
}

export default App
