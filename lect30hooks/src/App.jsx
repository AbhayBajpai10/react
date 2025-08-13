import { useEffect, useState } from 'react'
import './App.css'
import styled from 'styled-components';
function App() {
  const [count, setCount] = useState(0)
  const [t, sett] = useState(0)

  const Heading=styled.h1`
  color:red;
  border: 1px solid blue;
  margin: 20px;
  padding: 20px;
  border-radius: 5px;
  font-size: 1.6em;
  `;

  const Title = styled.h1`
  font-size: 1.5em;
  text-align: center;
  color: palevioletred;
`;
  useEffect(()=>{
    onlycounter();
  },[count]) 
  function callone(){
    console.log("f called");
  }
  function onlycounter() {
    console.log("Count is called",count);
  }
  return (
    <>
      <h1>Hooks</h1>
      <Title>Hooks and styles components in react</Title>
      <button onClick={()=>setCount(count+1)}>Counter {count}</button>
      <button onClick={()=>sett(t+1)}>Times {t}</button>
      <Heading>Hello Guys</Heading>
    </>
  )
}

export default App
