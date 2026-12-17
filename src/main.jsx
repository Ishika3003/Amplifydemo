import React, {useState,useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';
const products=[{id:1,name:'Classic T-shirt',category:'T-shirts',price:799,icon:'👕'},{id:2,name:'Denim Jeans',category:'Jeans',price:1499,icon:'👖'},{id:3,name:'Everyday Sneakers',category:'Shoes',price:2499,icon:'👟'},{id:4,name:'Winter Jacket',category:'Jackets',price:2999,icon:'🧥'},{id:5,name:'Relaxed T-shirt',category:'T-shirts',price:999,icon:'👕'},{id:6,name:'Straight Fit Jeans',category:'Jeans',price:1799,icon:'👖'}];
const money=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n);
function App(){
 const [query,setQuery]=useState(''); const [category,setCategory]=useState('All');
 const [cart,setCart]=useState(()=>{try{return JSON.parse(localStorage.getItem('stylehub-cart'))||{}}catch{return {}}});
 useEffect(()=>{localStorage.setItem('stylehub-cart',JSON.stringify(cart))},[cart]);
 const change=(id,delta)=>setCart(old=>{const next={...old};next[id]=Math.max(0,(next[id]||0)+delta);if(!next[id])delete next[id];return next});
 const total=products.reduce((sum,p)=>sum+p.price*(cart[p.id]||0),0);
 const filtered=products.filter(p=>(category==='All'||p.category===category)&&p.name.toLowerCase().includes(query.toLowerCase()));
 return <><header><strong>STYLEHUB.</strong><a href="#cart">Cart ({Object.values(cart).reduce((a,b)=>a+b,0)})</a></header><main><section className="hero"><small>THE EVERYDAY COLLECTION · V1.0</small><h1>Wear your own style.</h1><p>Discover everyday essentials, made for you.</p><a href="#shop">Shop collection →</a></section><section id="shop"><h2>Explore products</h2><div className="filters"><input aria-label="Search products" placeholder="Search products" value={query} onChange={e=>setQuery(e.target.value)}/><select aria-label="Category" value={category} onChange={e=>setCategory(e.target.value)}>{['All','T-shirts','Jeans','Shoes','Jackets'].map(c=><option key={c}>{c}</option>)}</select></div><div className="grid">{filtered.map(p=><article key={p.id}><div className="photo">{p.icon}</div><small>{p.category}</small><h3>{p.name}</h3><p>{money(p.price)}</p><button onClick={()=>change(p.id,1)}>Add to cart</button></article>)}</div>{!filtered.length&&<p>No products found.</p>}</section><section id="cart"><h2>Your shopping cart</h2>{products.filter(p=>cart[p.id]).map(p=><div className="line" key={p.id}><span>{p.name} · {money(p.price*cart[p.id])}</span><div><button aria-label={'Remove one '+p.name} onClick={()=>change(p.id,-1)}>−</button> {cart[p.id]} <button aria-label={'Add one '+p.name} onClick={()=>change(p.id,1)}>+</button></div></div>)}{!total&&<p>Your cart is empty.</p>}<h3>Total: {money(total)}</h3><p>Demo storefront — no payments are collected.</p></section></main><footer>StyleHub · React + AWS Amplify Hosting</footer></>;
}
createRoot(document.getElementById('root')).render(<App/>);
