import { useNavigate, Link } from "react-router-dom";
import "../styles/Auth.css";

function Register(){

const navigate = useNavigate();

const registerUser=()=>{
alert("Registered Successfully!");
navigate("/");
};

return(
<div className="auth-container">
<div className="auth-box">

<h2>Create Account</h2>

<input placeholder="Username"/>
<input placeholder="Email"/>
<input type="password" placeholder="Password"/>

<button onClick={registerUser}>Register</button>

<p>Already registered? <Link to="/">Login</Link></p>

</div>
</div>
);
}

export default Register;