import './login.css';
import {useNavigate} from "react-router-dom"
import { useState } from 'react';
import axios from "axios";

function Login() {
  const navigate = useNavigate();
    const [email,setEmail] = useState("");
      const [password,setPassword] = useState("");

      async function HandLogin(e){
        e.preventDefault();
        if (!email.trim() || !password) {
          alert("Please enter email and password");
          return;
        }
        try{
          const res= await axios.post("http://localhost:5000/login",{
            email: email.trim(),
            password
          });
          alert(res.data?.message || "Login successful");
          navigate("/home");
        }catch (error){
          alert(error.response?.data?.message || error.message || "Login failed");
        }
      }
      
  return (
    <>
    <div className="login">
    <span className="brand-logo brand-logo-top-left">NET MIRROR</span>
    <form className='details' onSubmit={HandLogin}>
      <h1>Sign In</h1>
        <input type="text" placeholder='enter email id' value={email} onChange={(e)=>setEmail(e.target.value)}></input ><br />
        <input type="password" placeholder='enter password' value={password} onChange={(e)=>setPassword(e.target.value)}></input ><br />
        <button type="submit">Login</button>
    </form>       
    </div>
    </>
  )
}

export default Login