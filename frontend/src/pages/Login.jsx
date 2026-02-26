import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import "../styles/Auth.css";

function Login() {

const navigate = useNavigate();

const [user,setUser]=useState("");
const [pass,setPass]=useState("");

const login=()=>{
 if(user && pass){
   navigate("/dashboard");
 }else{
   alert("Enter login details");
 }
};

return(
<div className="auth-container">
<div className="auth-box">

<h2>🥗 NutriBalance Login</h2>

<input placeholder="Username"
onChange={(e)=>setUser(e.target.value)}/>

<input type="password"
placeholder="Password"
onChange={(e)=>setPass(e.target.value)}/>

<button onClick={login}>Login</button>

<p>No account? <Link to="/register">Register</Link></p>

</div>
</div>
);
}

export default Login;