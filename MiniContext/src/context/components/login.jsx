import React,{useState,useContext,} from 'react'
import UserContext from '../Userconetext'


function login() {
    const [username,setusername]=useState("")
     const [password,setpassword]=useState("")
    const handleSubmit =()=>{

    }
  return (
    <div>
        <h2>Login</h2>
        <input type="text" placeholder='username' />
        <input type="password" placeholder='password' />
        <button onClick={handleSubmit}>submit</button>
    </div>
  )
}

export default login
