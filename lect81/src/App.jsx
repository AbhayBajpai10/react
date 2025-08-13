import './App.css'
import { useReducer } from 'react'

const emptydata = {
  name: '',
  pass: '',
  address: '',
  email: '',
  city: ''
}

const reducer = (state, action) => {
  console.log(state, action);
  return { ...state, [action.type]: action.val };
}

function App() {
  // useReducer is an alternative to useState for handling multiple form fields
  const [state, dispatch] = useReducer(reducer, emptydata);

  return (
    <>
      <h1>USEREDUCER HOOK</h1>
      <input type="text" onChange={(e) => dispatch({ val: e.target.value, type: 'name' })} placeholder='Enter name' /><br /><br />
      <input type="text" onChange={(e) => dispatch({ val: e.target.value, type: 'pass' })} placeholder='Enter password' /><br /><br />
      <input type="text" onChange={(e) => dispatch({ val: e.target.value, type: 'address' })} placeholder='Enter address' /><br /><br />
      <input type="text" onChange={(e) => dispatch({ val: e.target.value, type: 'email' })} placeholder='Enter email' /><br /><br />
      <input type="text" onChange={(e) => dispatch({ val: e.target.value, type: 'city' })} placeholder='Enter city' /><br /><br />
      <button>Submit</button>

      <ul>
        <li>Name: {state.name}</li>
        <li>Password: {state.pass}</li>
        <li>Address: {state.address}</li>
        <li>Email: {state.email}</li>
        <li>City: {state.city}</li>
      </ul>
    </>
  )
}

export default App
