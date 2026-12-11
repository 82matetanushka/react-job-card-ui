import React from 'react'
import Amazon from './assets/Amazon.png'
import Google from './assets/Goggle.png'

import Dribbble from './assets/Dribbble.png'
import Figma from './assets/Figma.png'
import Airbnb from './assets/Airbnb.png'
import Apple from './assets/Apple.png'
import Netflix from './assets/Netflix.png'
import Spotify from './assets/Spotify.png'
import Adobe from './assets/Adobe.png'
import Microsoft from './assets/Microsoft.png'
import Card from './Component/Card'
function App(){
const jobs = [
  {
    img: Amazon,
    name: "Amazon",
    date: "5 days ago",
    position: "Senior UI/Ux Designer",
    tag1: "Part Time",
    tag2: "Senior Level",
    salary: "$120/hr",
    city: "Mumbai/Pune"
  },
  {
    img: Google,
    name: "Google",
    date: "30 days ago",
    position: "Graphic Designer",
    tag1: "Part-Time",
    tag2: "Flexible Schedule",
    salary: "$150-220k",
    city: "Kochi, India"
  },
  {
    img: Dribbble,
    name: "Dribbble",
    date: "18 days ago",
    position: "Senior Motion Designer",
    tag1: "Contract",
    tag2: "Remote",
    salary: "$85/hr",
    city: "Chennai, India"
  },
  {
    img: Figma,
    name: "Figma",
    date: "5 days ago",
    position: "UX Designer",
    tag1: "Full-Time",
    tag2: "In office",
    salary: "$200-250k",
    city: "Bangalore, India"
  },
  {
    img: Airbnb,
    name: "Airbnb",
    date: "5 days ago",
    position: "Junior UI/UX Designer",
    tag1: "Contract",
    tag2: "Remote",
    salary: "$100/hr",
    city: "Delhi, India"
  },
  {
    img: Apple,
    name: "Apple",
    date: "5 days ago",
    position: "Graphic Designer",
    tag1: "Full-Time",
    tag2: "Flexible Schedule",
    salary: "$85-120k",
    city: "Kerala, India"

  },
  {
  img: Microsoft, 
  name: "Microsoft",
  date: "10 days ago",
  position: "Frontend Developer",
  tag1: "Full-Time",
  tag2: "Remote",
  salary: "$110/hr",
  city: "Hyderabad, India"
},
{
  img: Netflix,
  name: "Netflix",
  date: "7 days ago",
  position: "UI/UX Designer",
  tag1: "Full-Time",
  tag2: "Senior Level",
  salary: "$130/hr",
  city: "Mumbai, India"
},
{
  img: Adobe,
  name: "Adobe",
  date: "12 days ago",
  position: "Graphic Designer",
  tag1: "Contract",
  tag2: "Remote",
  salary: "$90/hr",
  city: "Pune, India"
},
{
  img: Spotify,
  name: "Spotify",
  date: "3 days ago",
  position: "Product Designer",
  tag1: "Full-Time",
  tag2: "Hybrid",
  salary: "$100/hr",
  city: "Bangalore, India"
}
];
return (
    <div className="parent">
      {
  jobs.map(function(item){
  return (
    <div >
    <Card 
    img={item.img}
    name={item.name}
    date={item.date}
    position={item.position}
    tag1={item.tag1}
    tag2={item.tag2}
    salary={item.salary}
    city={item.city}
    /> 
    </div>
)}
)}
</div>
)
}


export default App;
