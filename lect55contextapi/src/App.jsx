import { useState } from "react";
import "./App.css";
import Classcomp from "./Classcomp";
import College from "./College";
import { Subcontext } from "./Contextdata";
import useToggle from "./useToggle";

function App() {
  const[sub,setsub]=useState("Hindi")
  const[val,toggleValue]=useToggle(true)
  return (
    <div style={{ background: "yellow", padding: 10 }}>
      <Subcontext.Provider value={sub}>
        <select onChange={(e)=>setsub(e.target.value)}>
          <option value="math">Math</option>
          <option value="hindi">Hindi</option>
          <option value="english">English</option>
        </select>
        <h1>Context API</h1>
        <button onClick={()=>setsub('')}>Clear</button>
        <College />
      </Subcontext.Provider>




      {/* making custom hooks  */}
      <br /><br />
      <hr />
      <br /><br />

      
      <button onClick={toggleValue}>Toggle Heading</button>
      <button onClick={()=>toggleValue(false)}>Hide Heading</button>
      <button onClick={()=>toggleValue(true)}>Show Heading</button>
      {
        val?<h1>Custom Hooks</h1>:null
      }

    </div>
    // {/* context api- 1 components se direct doosre components se data share kr skte h  */}
    // {/* 1- create context- to initiate context api
    // 2- provider - use for update or provide data
    // 3- useContext - get data from contextapi  */}
  );
}

export default App;
