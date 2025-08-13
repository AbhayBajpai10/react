import { useState } from "react"

const useToggle=(defaultval)=>{
    const[value,setval]=useState(defaultval)
    function toggleValue(val) {
        console.log(val);
        if(typeof val!='boolean') {
            console.log("if");
            setval(!value)
        }
        else {
            console.log("else");
            setval(val)
        }
    }
    return [value,toggleValue]
}
export default useToggle