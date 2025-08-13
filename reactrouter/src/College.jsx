import React from 'react'
import { Link, NavLink, Outlet } from 'react-router'

function College() {
  return (
    <div className='college' style={{textAlign:'center'}}>
      <h1>College page</h1>
      <NavLink className='link' to="student">Students</NavLink>
      <NavLink className='link' to="department">Departments</NavLink>
      <NavLink className='link' to="data">College Data</NavLink>
      <Outlet/>
    </div>
  )
}

export default College
