import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Dashboard.css";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";

function Dashboard() {

const [problem,setProblem]=useState("");
const [solution,setSolution]=useState("");
const [diet,setDiet]=useState("");
const [chartData,setChartData]=useState([]);
const [satisfaction,setSatisfaction]=useState(70);

/* ================= DATA ================= */

const nutritionData={
tiredness:{
solution:"Iron deficiency",
diet:"Spinach, Dates, Beetroot, Lentils",
analysis:[
{name:"Iron",value:40},
{name:"Protein",value:60},
{name:"Vitamin C",value:70}
]
},
weakbones:{
solution:"Calcium deficiency",
diet:"Milk, Paneer, Ragi, Almonds",
analysis:[
{name:"Calcium",value:35},
{name:"Vitamin D",value:50},
{name:"Protein",value:65}
]
},
hairfall:{
solution:"Protein/Biotin deficiency",
diet:"Eggs, Soybeans, Peanuts",
analysis:[
{name:"Protein",value:45},
{name:"Biotin",value:30},
{name:"Zinc",value:55}
]
},
immunity:{
solution:"Vitamin C deficiency",
diet:"Amla, Orange, Lemon",
analysis:[
{name:"Vitamin C",value:30},
{name:"Fiber",value:60},
{name:"Antioxidants",value:50}
]
},
vision:{
solution:"Vitamin A deficiency",
diet:"Carrots, Mango, Pumpkin",
analysis:[
{name:"Vitamin A",value:35},
{name:"Beta Carotene",value:70},
{name:"Fiber",value:55}
]
},
fatigue:{
solution:"Vitamin B12 deficiency",
diet:"Milk, Eggs, Yogurt",
analysis:[
{name:"B12",value:25},
{name:"Protein",value:60},
{name:"Energy",value:70}
]
},
stress:{
solution:"Vitamin B Complex deficiency",
diet:"Whole grains, Nuts, Seeds",
analysis:[
{name:"B Vitamins",value:40},
{name:"Magnesium",value:55},
{name:"Omega",value:50}
]
}
};

const handleSelect=(e)=>{
const value=e.target.value;
setProblem(value);

if(nutritionData[value]){
setSolution(nutritionData[value].solution);
setDiet(nutritionData[value].diet);
setChartData(nutritionData[value].analysis);
}
};

/* ================= FOOD TABLE ================= */

const foods=[
{name:"Apple 🍎",cal:52},
{name:"Banana 🍌",cal:89},
{name:"Carrot 🥕",cal:41},
{name:"Spinach 🥬",cal:23},
{name:"Mango 🥭",cal:60},
{name:"Potato 🥔",cal:77},
{name:"Tomato 🍅",cal:18},
{name:"Broccoli 🥦",cal:34}
];

return(

<div className="dashboard">

{/* NAVBAR */}
<nav className="navbar">

<h2>🥗 NutriBalance</h2>

<ul className="nav-links">
<li><Link to="/dashboard">Home</Link></li>
<li><Link to="/user">User</Link></li>
<li><Link to="/admin">Admin</Link></li>
</ul>

</nav>

{/* HERO */}
<section className="hero">
<h1>AI Nutrition Analyzer Dashboard</h1>
<p>Select health problems & get smart diet solutions instantly</p>
</section>

{/* DROPDOWN */}
<div className="solver-box">
<select onChange={handleSelect}>
<option value="">Select Health Problem</option>
<option value="tiredness">Tiredness</option>
<option value="weakbones">Weak Bones</option>
<option value="hairfall">Hair Fall</option>
<option value="immunity">Low Immunity</option>
<option value="vision">Vision Problems</option>
<option value="fatigue">Fatigue</option>
<option value="stress">Stress</option>
</select>
</div>

{/* RESULT */}
{solution &&(
<div className="result">

<div className="solution-card">
<h3>🧪 Deficiency</h3>
<p>{solution}</p>
</div>

<div className="diet-card">
<h3>🥗 Recommended Diet</h3>
<p>{diet}</p>
</div>

</div>
)}

{/* GRAPH */}
{chartData.length>0 &&(
<div className="chart-section">

<h2>Nutrition Analysis</h2>

<BarChart width={550} height={300} data={chartData}>
<CartesianGrid strokeDasharray="3 3"/>
<XAxis dataKey="name"/>
<YAxis/>
<Tooltip/>
<Bar dataKey="value"/>
</BarChart>

</div>
)}

{/* SATISFACTION */}
<div className="satisfaction">
<h2>User Health Satisfaction</h2>

<input
type="range"
min="0"
max="100"
value={satisfaction}
onChange={(e)=>setSatisfaction(e.target.value)}
/>

<p>{satisfaction}% Healthy Score</p>

</div>



{/* ABOUT DIET */}
<section className="about-diet">

<h2>About Healthy Diet</h2>

<p>
Balanced nutrition includes proteins, vitamins, minerals,
carbohydrates and hydration. NutriBalance helps maintain
a healthy lifestyle through smart diet recommendations.
</p>

<div className="diet-info">
<div className="diet-card2">🥬 Vegetables boost immunity</div>
<div className="diet-card2">🍎 Fruits improve digestion</div>
<div className="diet-card2">🥛 Dairy strengthens bones</div>
<div className="diet-card2">🌾 Whole grains give energy</div>
</div>

</section>

{/* REVIEWS */}
<section className="reviews">

<h2>User Reviews</h2>

<div className="review-container">
<div className="review">⭐⭐⭐⭐⭐<p>Improved my health!</p><h4>- Rahul</h4></div>
<div className="review">⭐⭐⭐⭐⭐<p>Great nutrition guidance.</p><h4>- Priya</h4></div>
<div className="review">⭐⭐⭐⭐<p>Very useful dashboard.</p><h4>- Arjun</h4></div>
<div className="review">⭐⭐⭐⭐⭐<p>Best student project idea!</p><h4>- Sneha</h4></div>
</div>

</section>

<footer className="footer">
© 2026 NutriBalance Smart Nutrition System
</footer>

</div>
);
}

export default Dashboard;