import React from 'react'

function Wrapper({children,color="black"}) {
  return (
    <div style={{color:color,border:"5px solid blue"}}>
        {children}
    </div>
  )
}

export default Wrapper
