import { useState } from 'react'
import './App.css'

function App() {
  const [users, setusers] = useState([])
  const [user, setuser] = useState('')
  const handleusers=()=>{
    setusers([...users,user])
  }
  console.log(users);
  const t=users.length
  const last=users[users.length-1]
  const unique=[...new Set(users)].length

  const [data,setdata]=useState({
    name: 'abhay',
    address: {
      city:'delhi',
      country: 'India'
    }
  })

  const handlename=(val)=>{
    data.name=val
    setdata({...data})  //important 
  }
    const handlecity=(c)=>{
    data.address.city=c
    setdata({...data})  //important 
  }
    const handlecountry=(country)=>{
    data.address.country=country
    setdata({...data})  //important 
  }
  return (
    <>
      {/* derived states in react  */}
      <h1>Total Users: {t}</h1>
      <h1>Last Users: {last}</h1>
      <h1>Unique Users: {unique}</h1>
      <input type="text" onChange={(e)=>setuser(e.target.value)} placeholder="enter user name"/>
      <button onClick={handleusers}>Add User</button>
      {
        users.map((it,ind)=>(
          <h4 key={ind}>{it}</h4>
        ))
      }


      {/* making objects in state  */}
      <div>
        <h1>Update objects in states</h1>
        <input type="text" placeholder='update name'
        onChange={(e)=>{handlename(e.target.value)}}/> <br /> <br />
        <input type="text" placeholder='update city'
        onChange={(e)=>{handlecity(e.target.value)}}/> <br /> <br />
        <input type="text" placeholder='update country'
        onChange={(e)=>{handlecountry(e.target.value)}}/> <br />
<br />
        <h2>Name: {data.name}</h2>
        <h2>City: {data.address.city}</h2>
        <h2>Country: {data.address.country}</h2>
      </div>


    </>
  )
}

export default App
