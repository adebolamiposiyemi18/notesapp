import logo from './logo.svg';
import './App.css';
import {Routes, Route, Link} from 'react-router-dom'
import Homepage from './components/Homepage';
import Meals from './components/Meals';

function App() {
  return (
    <div className="App">
    <nav>
      <Link to="/"></Link>
    </nav>


    <Routes>
      <Route path="/" element={<Homepage/>}/>
      <Route path="/meal/:id" element={<Meals/>}/>
    </Routes>
    </div>
  );
}

export default App;
