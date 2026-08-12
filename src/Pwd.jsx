import { useState } from "react"

function Pwd(){
    const [pass,setPass] = useState(false)
    return(
        <div className="page">
           
                <h1>Show/Hide Password</h1>
                <input type={pass? 'text' : 'password'} placeholder="Enter password here"/>
                <button onClick={() =>setPass(!pass)}>
                    {pass? 'hide' : 'show'}
                </button>
       
        </div>      
    )
}
export default Pwd