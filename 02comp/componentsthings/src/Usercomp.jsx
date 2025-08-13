import React from 'react'

function Usercomp() {
  return (
    <div>
      <h1>Hola Amigo KAISE HO THEEK HO</h1>
    </div>
  )
}
//we can not export two components so for other components we use export prefix, and agr use krna h to app file me {Profile} aise krke import kra skte hai
export function Profile() {
    return (
        <div>
            <h2>Saapri meri profile h saapri</h2>
        </div>
    )
}
export default Usercomp;
