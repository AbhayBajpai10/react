import {useState } from 'react'
import './App.css'
import User from './User';
import Wrapper from './Wrapper';
import Checkboxes from './Checkboxes';

function App() {
  let [fruit, setfruit] = useState("Apple")
  const [display, setdisplay] = useState(true)
  const[val,setval]=useState("")
  const[gender,setgender]=useState("Male")
  const[city,setcity]=useState("Kanpur")
  function setFruit() {
    setfruit("Banana");
  }
  let str="Abhay"
  let sub="CSE"
  return (
    <>
      {/* simple states concept  */}
      <h1>Fruit Name</h1>
      <h1>{fruit}</h1>
      <button onClick={setFruit}>Change</button>


      {/* hide and show method  */}
      <h2>Here i'll show name</h2>
      {
        display?<h3>Abhay</h3>:<h3>NO Name</h3>
      }
      <button onClick={()=>setdisplay(!display)}>Toggle</button>

      {/* props  */}
      <User name={str} subject={sub}/>


      {/* passing jsx as props  */}
      <div>
        <Wrapper color='blue'>
        <h1>Hello Guyss</h1>
        </Wrapper>
        <Wrapper color='red'>
        <h1>Hello Abhay</h1>
        </Wrapper>
        <Wrapper>
        <h1>Default color</h1>
        </Wrapper>
      </div>


      {/* input in react js  */}
      <div>
        <h1>Here is yout input</h1>
        <input type="text" placeholder='Enter some' onChange={(e)=>setval(e.target.value)} value={val}/>
        <h2>{val}</h2>
        <button onClick={()=>setval("")}>clear</button>
      </div>


      {/* controlled components  check box*/}
      <Checkboxes/>



      {/* radio button  */}
      <div>
        <h1>Select gender : {gender}</h1>
        <input type="radio" name='gender' id='male' onClick={(e)=>setgender(e.target.value)} value={"male"} checked={gender=='male'}/>
        <label htmlFor="male">Male</label>
        <input type="radio" name='gender' id='female' onClick={(e)=>setgender(e.target.value)} value={"female"} checked={gender=='female'}/>
        <label htmlFor="female">Female</label>
      </div>
      <br/><br/><br/><br/>
      <h3>Select City</h3>
      <select onChange={(e)=>setcity(e.target.value)} defaultValue={"Kanpur"}>
        <option  value="Noida" >Noida</option>
        <option  value="Delhi">Delhi</option>
        <option  value="Lucknow">Lucknow</option>
        <option  value="Kanpur">Kanpur</option>
      </select>
      <h2>Selected City: {city}</h2>
    </>
  )
}

export default App
