import React from 'react'

const Employee = (props) => {

    let employeeName = props.employee.name
    let job = props.employee.job
    let department = props.employee.department
    let salary = props.employee.salary

  return (
    <>
    <div className='body'>
      <div className='employee'> 
        <h2>{employeeName}</h2>
        <p>Job Title:{job}</p>
        <p>Department:{department}</p>
        <p>Salary:{salary}</p>
    </div>
    </div>

    </>
  )
}

export default Employee