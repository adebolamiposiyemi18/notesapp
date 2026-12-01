import logo from './logo.svg';
import './App.css';
import Employee from "./components/Employee"
import Main from "./components/Main"
import Nav from"./components/Nav"
import { useState } from 'react';
import { Routes, Route , Link , useNavigate} from 'react-router-dom';

import About from "./components/About"
import Contact from "./components/Contact"
import NotFound from './components/NotFound';

import Navigate from './components/Navigate';
import { BsAirplane } from "react-icons/bs";

function App() {
//   let name = "Adebolanle"

// let students = ["adebolanle","foluwake","semilore",]

// const [Num,setNum] = useState(0)


// const add = () =>{
// setNum(Num + 1)
// }

// const sub = () =>{
// setNum(Num- 1)
// }
// const handleChange = (event) =>{
//   console.log(event.target.value)
// }
// let people = [
//     {   id: 1,
//         name: "Mary",
//         course: "Computer Science"
//     },
//     {   id: 2,
//         name: "John",
//         course: "Mathematics"
//     },
//     {   id: 3,
//         name: "David",
//         course: "Engineering"
//     },
//     {
//         id: 4,
//         name: "Sarah",
//         course: "Biology"
//     }
// ];
  // let imageSrc = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQq7QpSnOk3vvwUbFFab4Ppkn60T4DGlUvpGluYO9aPVA&s=10"
  return (
    <div className="App">
      <nav>
        <Link to="/">Home</Link>
       <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
       <Routes>
        <Route path="/"/>
          <Route path="/about"
          element={<About/>}/>
           {/* <Route path="/contact" 
          element={<Contact/>}/> */}
          <Route path="*" 
          element={<NotFound/>}/>
          <Route  path="/contact" 
          element={<Navigate replace to ="/navs"/> }/>
        </Routes>

        <p className='plane'><BsAirplane /></p>

   {/* <h1>Hi my name is {name}</h1>
   <img src={imageSrc} alt= "shoes"/> 
    {
      students.map(student => {
      return <h1> {student}</h1>
      })
    }
<div style={{display:"flex"}}>
{
  people.map(people =>{
        return (
          <div style ={{border:"1px solid black",width:"200px"}}>
          <p>{people.id}</p>
           <h1>{people.name}</h1>
           <h2>{people.course}</h2>
        </div>
        )
      })
}

</div>
  

<Employee
employee ={{
    name: "John Smith",
    job: "Software Developer",
    department: "IT",
    salary: 85000
}}
/>
<Employee
  employee= {{
    name: "Mercy Johnson",
     job: "Human Resources Manager",
    department: "Human Resources",
    salary: 75000
  }}
/>
<Employee
employee={{
name: "Michael Davis",
  job: "Sales Executive",
  department: "Sales",
  salary: 55000
}}
/>
<Employee
employee={{
name: "Sarah Wilson",
  job: "Marketing Specialist",
  department: "Marketing",
  salary: 60000
}}
/>
<Employee
employee={{
  name: "David Brown",
 job: "Accountant",
   department: "Finance",
  salary: 65000
}}
/>




<Nav/>
<input onChange={handleChange}/>


<p> Number :{Num}</p> 

<button onClick={add}> add </button>
 <button onClick={sub}>subtract </button> */}
    </div>



  );
}

export default App;
