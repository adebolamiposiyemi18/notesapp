import logo from './logo.svg';
import './App.css';
import {useEffect, useState} from "react";


function App() {

  const [notes, setNotes] = useState([]) 
  const [note, setNote] = useState("")
  const [editIndex, setEditIndex] = useState(null)


  const addNote = () =>{
    if(note.trim() === ""){
      return
    }

   let updatedNotes

   if(editIndex != null){
    updatedNotes = notes.map((item, index) => {
      if (index === editIndex) {
        return note;
      } else {
        return item;
      }
   })
   setEditIndex(null)
   } else {
    updatedNotes = [...notes, note];
  }

  setNotes(updatedNotes)

  localStorage.setItem("notes", JSON.stringify(updatedNotes))


    setNote("")
  }

  useEffect(() => {
    
    const savedNotes = JSON.parse(localStorage.getItem("notes"))
  
    if (savedNotes) {
    setNotes(savedNotes)
}
  }, [])
  

  const deleteNote = (index) =>{
   const updatedNotes = notes.filter((note,i) =>{
    return i !== index
   })


   setNotes(updatedNotes)

   localStorage.setItem("notes",JSON.stringify(updatedNotes))
  }
  
   const editNote = (index) =>{
  setNote(notes[index]);
  setEditIndex(index)
   }



  return (
    <div className="App">

      <h1>My Notes</h1>
  <p className="subtitle">Write down your thoughts and ideas.</p>
     <textarea placeholder="Write your note here..."
     value={note} onChange = {(event)=>{
      setNote(event.target.value)
     }}
    ></textarea>


    <button onClick={addNote}>
       {editIndex !== null ? "Save Changes" : "Add Note"}</button>
   

   <div>
    {
      notes.map((note,index)=>{
        return(
        <div className='notes' key={index}>
        <p>{note}</p>

  <button onClick={()=> editNote(index)}>
    Edit
  </button>
  <button onClick={()=> deleteNote(index)}>
      Delete
  </button>
   

       </div>
        )
      })
       }
   </div>

    </div>
  );
}

export default App;
