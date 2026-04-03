"use client"
import Link from 'next/link'
import React, { useEffect, useState } from 'react'

function page() {

  let [data, setData]= useState([])
  useEffect(()=>{
    fetch("/api/posts/")
    .then(res=> res.json())
    .then(res=>setData(res))

  },[])

  return (
    <div>
       {data.map(post => (
        <div key ={post.id}>
         <h3><Link href={`/post/${post.id}`}>{post.title}</Link></h3><hr/>
          
        </div>
       ))}


    </div>
  )
}

export default page
