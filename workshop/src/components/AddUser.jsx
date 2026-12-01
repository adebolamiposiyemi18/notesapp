import React from 'react'
import { useFormik } from 'formik'
import { useNavigate } from 'react-router-dom'



const AddUser = () => {

    const formik = useFormik({
        initialValues : {
     name: "",
     bio: "",
        },

     onSubmit : (values) =>{
        console.log(values);
    }
    })
   

    const Navigate = () => useNavigate()

    const addUser = () =>{}
  return (
    <div>

<form onSubmit={formik.handleSubmit}>
<input type="text" placeholder='name' onChange={formik.handleChange} required name='name' />

<input type="text" placeholder='bio' onChange={formik.handleChange} required name='bio'/>


<button onClick={addUser} type='submit'>Add User</button>

</form>
    </div>
  )
}

export default AddUser;