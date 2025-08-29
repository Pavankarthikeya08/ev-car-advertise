import React from 'react'
import Back from './background/Back'
import {useState,useEffect} from 'react'
import Nav1 from './navbar/Nav1'
import Hero from './hero/Hero.jsx'
function App() {
  const [index,putindex]=useState(0)
  const [plays,playit]=useState(true)
useEffect(() => {
  const inter = setInterval(() => {
    putindex(index => (index === 2 ? 0 : index + 1));
  }, 3000); 
    return () => clearInterval(inter);
},[]);

  return (
    <>
    <Back index={index}  plays={plays} playit={playit}/>
    <Nav1/>
    <Hero index={index} putindex={putindex} plays={plays} playit={playit}/>
    </>
  )
}

export default App