import logo from './logo.svg';
import './App.css';
import { Routes, Route, Link, Form } from 'react-router-dom';
import Bag from "./components/Bag"
import Lipgloss from "./components/Lipgloss"
import Shoe from "./components/Shoe"
import Bagimg from "./hellokitty.webp"
import Lipglossimg from "./lipgloss.webp"
import Shoeimg from "./puma.webp"
import Main from "./components/Main"
import AddUser from "./components/AddUser"



function App() {
  return (
    <div className="App">
    {/* <nav>
      <Link to="/"></Link>
       <Link to="/bag">
       <img src={Bagimg}/></Link>
        <Link to="/shoe">
        <img src={Shoeimg}/></Link>
        <Link to="/lipgloss">
        <img src={Lipglossimg}/></Link>
    </nav>
  
<Routes>
  <Route path='/'/>
  <Route path='/Bag' element={<Bag/>}/>
  <Route path='/Shoe' element={<Shoe/>}/>
  <Route path='/Lipgloss' element={<Lipgloss/>}/>
</Routes> */}


<Main/>
<AddUser/>
    </div>
  );
}

export default App;
