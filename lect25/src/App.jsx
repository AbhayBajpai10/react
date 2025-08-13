
import { useState } from 'react'
import './App.css'
import Clock from './Clock'

function App() {
  const[color,setcolor]=useState("red")

  const user=[
    {
     id: '1',
    name:'Anil',
    age: '29',
    email:'Awm'
    },
    {
       id: '2',
    name:'Aniljkbdc ',
    age: '29',
    email:'Awmewjkwnk'
    },
    {
       id: '3',
    name:'Anijnefl',
    age: '29',
    email:'Awkjcbwemk'
    }
  ]

  return (
    <>
      {/* looping
       */}
       <table border="1">
          <thead>
            <tr>
              <td>ID</td>
              <td>Name</td>
              <td>Age</td>
              <td>Gmail</td>
            </tr>
          </thead>
          <tbody>
            {
              user.map((a)=>(
                <tr key={a.id}>
                  <td>{a.id}</td>
                  <td>{a.name}</td>
                  <td>{a.age}</td>
                  <td>{a.email}</td>
                </tr>
              ))
            }
          </tbody>
       </table>
       <br />
       <br />
       <br />
       <h1>Select bg color</h1>
       <select onChange={(e)=>(setcolor(e.target.value))}>
        <option value="red">Red</option>
        <option value="green">Green</option>
        <option value="blue">Blue</option>
       </select>
       <Clock color={color} bg={"black"}/>

            

    </>
  )
}

export default App
