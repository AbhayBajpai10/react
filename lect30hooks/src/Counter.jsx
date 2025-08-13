import React from 'react'

function Counter({c}) {
    const helper=()=>{
        console.log("F is called");
        
    }
    helper();
  return (
    <div>
      <h1>Counter val : {c}</h1>
    </div>
  )
}

export default Counter
