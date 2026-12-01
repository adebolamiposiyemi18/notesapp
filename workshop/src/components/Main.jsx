import React, { useState,useEffect } from 'react'


const Main = () => {
   
    const [loading, setLoading] = useState(false)
    const [people, setPeople] = useState([])

   const sendRequest = () =>{
 setLoading(true)

fetch("https://6afd7eab2a9c141d36b8976a.mockapi.io/api/v1/myapi")
        .then((response) =>  response.json())
        .then((data) => {
            setPeople(data)
      setLoading(false);
        });
   }




  return (
    <div>
<button onClick={sendRequest}>people</button>
{loading ? <p> Generating response..</p> : null}
<div>
    {
people.map((person,index)=>{
    return(
<div key={index} className='divs'>
<p>{person.id}</p>
<p>{person.name}</p>
<p>{person.class}</p>
<p>{person.age}</p>
</div>
    )
})
// console.log(people)

    }
</div>

    </div>
  )
}

export default Main