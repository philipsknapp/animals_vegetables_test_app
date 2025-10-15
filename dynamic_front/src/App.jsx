import Category from './components/Category.jsx'
import './App.css'

function App() {

  return (
    <div className="av">
      <Category title="Animal" url="/animals" attributes={["name", "species"]} />

      <Category title="Vegetable" url="/vegetables" attributes={["name", "flavor"]} />
    </div>
  )
}

export default App
