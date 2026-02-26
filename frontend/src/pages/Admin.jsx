import { Link } from "react-router-dom";
import "../styles/Admin.css";

function Admin() {

const users = [
{
id:1,
name:"Navya",
problem:"Weak bones",
diet:"milk, Amla, Ragi",
status:"Improving"
}
];

return (
<div className="admin-container">

{/* Navbar */}
<nav className="admin-navbar">
<h2>🥗 NutriBalance Admin</h2>

<div>
<Link to="/dashboard">Dashboard</Link>
<Link to="/">Logout</Link>
</div>
</nav>

{/* Header */}
<section className="admin-header">
<h1>Nutrition Control Panel</h1>
<p>Monitor user health analysis and diet plans</p>
</section>

{/* Statistics */}
<div className="stats">

<div className="stat-card">
<h3>Total Users</h3>
<p>1</p>
</div>

<div className="stat-card">
<h3>Active Diet Plans</h3>
<p>1</p>
</div>

<div className="stat-card">
<h3>Recovery Rate</h3>
<p>99%</p>
</div>

<div className="stat-card">
<h3>Critical Cases</h3>
<p>0</p>
</div>

</div>

{/* Diet Analysis Table */}
<section className="analysis-section">

<h2>User Diet Analysis</h2>

<table className="analysis-table">

<thead>
<tr>
<th>ID</th>
<th>User</th>
<th>Health Issue</th>
<th>Deficiency</th>
<th>Diet Plan</th>
<th>Status</th>
</tr>
</thead>

<tbody>
{users.map((u)=>(
<tr key={u.id}>
<td>{u.id}</td>
<td>{u.name}</td>
<td>{u.problem}</td>
<td>{u.deficiency}</td>
<td>{u.diet}</td>
<td>
<span className={`status ${u.status.toLowerCase()}`}>
{u.status}
</span>
</td>
</tr>
))}
</tbody>

</table>

</section>

{/* Admin Controls */}
<section className="controls">

<h2>Admin Actions</h2>

<div className="buttons">
<button>Add Diet Plan</button>
<button>Update Nutrition Data</button>
<button>Generate Report</button>
<button>Backup System</button>
</div>

</section>

</div>
);
}

export default Admin;