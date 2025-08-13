import React, { useState } from 'react'

function Checkboxes() {
    const [skill,setskill]=useState([])
    const helper=(e)=>{
        console.log(e.target.value,e.target.checked);
        if(e.target.checked) {
            setskill([...skill,e.target.value])
        }
        else {
            setskill([...skill.filter((item)=>item!=e.target.value)])
        }
    }
  return (
    <div>
      <h3>Select your skills</h3>
      <input onChange={helper} type="checkbox" id='php' value="PHP"/>
      <label htmlFor='php'>PHP</label><br/>
      <input onChange={helper} type="checkbox" id='cpp' value="Cpp"/>
      <label htmlFor='cpp'>Cpp</label><br/>
      <input onChange={helper} type="checkbox" id='java' value="Java"/>
      <label htmlFor='java'>Java</label><br/>
      <input onChange={helper} type="checkbox" id='ruby' value="Ruby"/>
      <label htmlFor='ruby'>Ruby</label>
      <h1>{skill.toString()}</h1>
    </div>
  )
}

export default Checkboxes
