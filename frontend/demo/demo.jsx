import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import '@fontsource-variable/manrope';
import './style.css';
import logo from '../app/icon.svg';
import scene from '../public/images/community-sky.png';
import {summary} from './model.js';

const steps=[
 ["Match","Donor","How many notebooks can you give?","Bright Future Foundation needs 12 notebooks. Choose a quantity to reserve for this request.","Confirm match"],
 ["Pickup","Donor","Choose a pickup window","The notebooks are reserved. Pick a time for the NGO to collect them.","Schedule pickup"],
 ["Receipt","NGO","Did the notebooks arrive?","Check the handover before confirming. This demo simulates the photo review used by the full app.","Confirm receipt"],
 ["Impact","Donor","Delivery complete","The confirmed notebooks now count toward donor impact. Any remaining need stays open.","Try another donation"]
];
function Demo(){
 const [stage,setStage]=useState(0),[quantity,setQuantity]=useState(5),[slot,setSlot]=useState("Morning · 9–11 am");
 const totals=summary(stage,quantity);
 const [,role,title,description,action]=steps[stage];
 function reset(){setStage(0);setQuantity(5);setSlot("Morning · 9–11 am")}
 return <main>
 <header><strong><img width="36" alt="" src={logo}/>AllOFUs</strong><a href="https://github.com/pujithab27/AllOFUs">View source ↗</a></header>
 <div className="layout">
 <section className="story"><div className="intro"><small>Interactive demo</small><h1>Follow a donation<br/>from offer to receipt.</h1><p>Step into the shoes of a donor and an NGO. See what changes at each handover.</p></div>
 <img className="scene" alt="Illustration of volunteers sharing supplies by a lake" src={scene}/></section>
 <section className="panel">
 <div className="row"><small>Step {stage+1} of 4 · {role} view</small><button className="reset" onClick={reset}>Reset</button></div>
 <ol>{steps.map(([name],i)=><li key={name} aria-current={i===stage?'step':undefined} className={i<=stage?'active':''}>{name}</li>)}</ol>
 <div aria-live="polite"><h2>{title}</h2><p>{description}</p></div>
 {stage===0?<div className="counter"><button aria-label="Remove one notebook" disabled={quantity===1} onClick={()=>setQuantity(quantity-1)}>−</button><b>{quantity} notebook{quantity===1?'':'s'}</b><button aria-label="Add one notebook" disabled={quantity===12} onClick={()=>setQuantity(quantity+1)}>+</button></div>:
 stage===1?<select aria-label="Pickup window" value={slot} onChange={e=>setSlot(e.target.value)}><option>Morning · 9–11 am</option><option>Afternoon · 2–4 pm</option></select>:
 <div className="counter"><b>{quantity} × Notebook</b><span>{slot}</span></div>}
 <button className="cta" onClick={()=>stage===3?reset():setStage(stage+1)}>{action} <span>→</span></button>
 <hr/><div className="row"><b>Request progress</b><span>12 total</span></div>
 <div className="track"><i style={{width:totals.received/12*100+'%'}}/><i style={{width:totals.reserved/12*100+'%'}}/></div>
 <div className="stats">{Object.entries(totals).map(([name,value])=><div key={name}><b>{value}</b>{name}</div>)}</div>
 </section></div>
 <footer>Fictional data · No accounts, real pickups or uploads. Refreshing clears this walkthrough.</footer></main>
}
createRoot(document.getElementById('root')).render(<Demo/>);
