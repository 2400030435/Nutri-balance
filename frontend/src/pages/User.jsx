import { Link } from "react-router-dom";

function User(){
return(
<div style={{padding:"40px"}}>
<h1>User Profile</h1>
<p>Welcome to NutriBalance User Page</p>

<Link to="/dashboard">Back</Link>
</div>
);
}

export default User;