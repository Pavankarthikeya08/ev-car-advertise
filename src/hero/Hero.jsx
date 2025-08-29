import React from 'react'
import './hero.css'
 function Hero({index,putindex,plays,playit}) {
    
    if(index==0){
        return(
            <>
            <div className='div' onClick={()=>{plays?playit(false):playit(true)}}>
           <h1>Dive into</h1>
           <h1>Your Passion</h1>
           </div>
            </>
        )
      }
      else if(index==1){
        return(
            <>
            <div className='div' onClick={()=>{plays?playit(false):playit(true)}}>
            <h1>Indulge into</h1>
           <h1>Your Passion</h1>
           </div>
            </>
        )
      }
      else{
        return(
            <>
            <div className='div'onClick={()=>{plays?playit(false):playit(true)}}>
            <h1>Give into</h1>
           <h1>Your Passion</h1>
           </div>
            </>
        )
      }
}

export default Hero