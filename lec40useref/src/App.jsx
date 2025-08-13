import { useRef } from 'react'
import './App.css'
import User from './User'
//we can not use USEFORMSTATUS because it a part of next js, it is for understanding.
function App() {
  const inputref=useRef(null)  
  // input ka sara control lene k liye useref ka use krte h 
   const userref=useRef(null)  
   const passref=useRef(null)  

    const displayd=(n)=>{
        alert(n)
    }

  const helper=()=>{
    inputref.current.focus();
    inputref.current.style.color='red'
    inputref.current.value="4567890-"
  }
  const handleform=(e)=>{
    e.preventDefault(); //avoid reloading
    const user=document.querySelector("#user").value;
    const pass=document.querySelector("#password").value;
    console.log(user,pass);
    
  }
  const handleref=(e)=>{
    e.preventDefault();
    const u=userref.current.value;
    const p=passref.current.value;
    console.log(u,p);
  }

  const getuser=()=>{
    alert("got the user")
  }

  // const handlesubmit=async()=>{
  //   await new Promise(res=>setTimeout(res, 2000));
  //   console.log("Submit");
    
  // }

  // function Custform(){
  //   const {pending}=useFormStatus();

  //   return (
  //     // useFormStatus is used to show the pending state of the form
  //     <div>
  //         <input type="text" placeholder='enter name'/><br /><br />
  //         <input type="password" placeholder='enter password'/><br /><br />
  //         <button disabled={pending}>{pending ? "Submitting" : "Submit"}</button>
  //       </div>
  //   )
  // }
  return (
    <>
      <h2>Useref</h2>
      <input ref={inputref} type="text" placeholder='Enter name'/>
      <button onClick={helper}>Focus</button>


      {/* uncontrolled components  */}
      <form action="" method='post' onSubmit={handleform}><br /><br /><br />
        <input id="user" type="text" placeholder='enter name'/><br /><br />
        <input id="password" type="password" placeholder='enter name'/><br /><br />
        <button>Submit</button>
      </form>
      <hr /><hr />
      {/* uncontrolled components with useref  */}
      <form action="" method='post' onSubmit={handleref}><br /><br /><br />
        <input ref={userref} type="text" placeholder='enter name'/><br /><br />
        <input ref={passref} type="password" placeholder='enter name'/><br /><br />
        <button>Submit with REF</button>
      </form>

      <br /><hr />
      {/* pass function in components as props  */}
      <User displayd={displayd} getuser={getuser} name="virat"/>
      <User displayd={displayd} getuser={getuser} name="Raju"/>
      <User displayd={displayd} getuser={getuser} name="Shiva"/>
      {/* yaha pe hamne getuser ko call kiya, yaad rhna chahiye ki ham function ko as props bhej skte h na ki event ko
      bhut jagah aisa dikhaya gya h ki onClick={getuser} btt yaha onclick ek event na hoke ek fucntion h */}


      {/* useformstatus in react  */}
      {/* <form action={handlesubmit} method='post'>
        <Custform/>
      </form> */}
    </>
  )
}

export default App
