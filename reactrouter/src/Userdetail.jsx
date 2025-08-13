import React from 'react'
import { Link, useParams } from 'react-router'

function Userdetail() {
    const paradata=useParams();
    console.log(paradata.id);
    
  return (
    <div>
      <h1>User details page</h1>
      <h2>User id is : {paradata.id}</h2>
      <h1>
        <Link to="/users">Back</Link>
      </h1>
    </div>
  )
}

export default Userdetail
