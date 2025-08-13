import React from 'react'

function User({displayd,name,getuser}) {
  return (
    <div>
      <button onClick={()=>displayd(name)}>Display User</button>
      <button onClick={getuser}>Alert User</button>
    </div>
  )
}

export default User
