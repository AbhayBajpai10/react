import { useEffect, useState } from 'react'
import './App.css'

function App() {

  const [data,setdata]=useState([])
  useEffect(()=>{
    getdata()
  },[])
  async function getdata(){
    const url="https://dummyjson.com/users"
    let res=await fetch(url)
    res=await res.json()
    // console.log(res);
    setdata(res.users)
    

  }
  console.log(data);

  return (
    <>
      <h1>Getting data from API</h1> {
        data && data.map((user)=>(
          <h1>{user.firstName}</h1>
        ))
      }
    </>
  )
}

export default App
