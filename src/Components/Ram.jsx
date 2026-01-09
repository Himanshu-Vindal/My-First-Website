// import React from 'react'
import { useState } from 'react'
// import abc from '../assets/fuji.jpg.webp'



function Ram() {
// const [a, setA] =useState('../assets/fuji.jpg.webp')
// setA("../assets/lamp.jpg.webp")
  


const [a,setA]= useState("../assets/fuji.jpg.webp");

console.log(a)
setA("../assets/lamp.jpg.webp")
  return (
    <>
   <div style={{background:`url(${a})`,height:"80vh",width:"100%",border:"5px solid red"}}>

   </div> 
    </>
  )
}

export default Ram