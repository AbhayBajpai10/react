import React from 'react'
import { useContext } from 'react'
import { Subcontext } from './Contextdata'

function Subject() {
    const sub=useContext(Subcontext)
  return (
    <div style={{background:'aqua', padding:10}}>
      <h4>Subject is: {sub} </h4>

    </div>
  )
}

export default Subject
