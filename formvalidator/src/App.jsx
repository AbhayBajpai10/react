import { useActionState, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const helper=(prev,data)=>{
    
    let name=data.get('name')
    let pass=data.get('pass')
    let regexx=/^[A-Z0-9]+$/i;
    if(!name || name.length>5)
    {
      return {error:"Name should have 5 characters only also not empty",name,pass}
    }
    else if(!regexx.test(pass)) {
      return {error:"password can have only alphabets and numbers",name,pass}
    }
    else {
      return {message:"Form submitted successfully",name,pass}
    }
  }
  const [data,action,pending] = useActionState(helper)
  console.log(data);
  
  return (
    <>
    <h1>Validation</h1>
    {
      data?.message && <span style={{color:'green'}}>{data?.message}</span>
    }
    {
      data?.error && <span style={{color:'red'}}>{data?.error}</span>
    }
    <form action={action}>
      <input defaultValue={data?.name} type="text" name='name' placeholder='enter name' /><br /><br />
      <input defaultValue={data?.pass} type="text" name='pass' placeholder='enter password' /> <br /><br />
      <button >Login</button>
    </form>
    </>
  )
}

export default App
