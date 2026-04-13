import React, { useState, useEffect } from "react";
import '../styles/demo.css'

function Demo() {
const [users, setUser] = useState([]);
async function getAlluser() {
try {
const response = await fetch(
"https://jsonplaceholder.typicode.com/users",
{
method: "GET",
},
);
const data = await response.json();
console.log(data);
setUser(data);
} catch (error) {
console.error("Error has happend", error);
}
}

useEffect(() => {
getAlluser();
}, []);

const result = users.map((x) => {
return (<div key={x.id} className="child-container">
<h2>{x.id}</h2>
<h1>Name:{x.name}</h1>
<p> Username:{x.username}</p>
<p>Email:{x.email}</p>
<p>Address:{x.address.street}</p>
<p>Suite:{x.address.suite}</p>
<p>City:{x.address.city}</p>
<p>Zipcode:{x.address.zipcode}</p>
<p>Lat:{x.address.geo.lat}</p>
<p>Lan:{x.address.geo.lng}</p>
<p>Phone No:{x.phone}</p>
<p>Website:{x.website}</p>
<p>Company Name:{x.company.name}</p>
<p>CatchPhrase:{x.company.catchPhrase}</p>
<p>Bs:{x.company.bs}</p>



</div>
);
}



); return <div className="container">{result}</div>;
}

export default Demo;