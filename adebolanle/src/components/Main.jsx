import React, { useEffect, useState } from 'react'


const Main = (props) => {


  let {color,backgroundColor,fontSize} = props.mystyle
  console.log(props)

  const [count, setCount] = useState(0)

  useEffect(() => {

  setTimeout (() => {
    setCount(() => count + 1)
   } ,1000)
}, [])
  
  return (
    <div>
 <button onClick={props.funct}>click me</button>

<p style={{color,backgroundColor}}>
  this is a sentence
</p>
<h4>{count}</h4>
    </div>
  )
}


export default Main