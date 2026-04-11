"use client"
import {useState} from "react"

export default function AddBlog(){

const [title,setTitle]=useState("")
const [content,setContent]=useState("")
const [image,setImage]=useState("")
const [slug,setSlug]=useState("")

function generateBlog(){

const blog = {
title,
slug,
image,
date:new Date().toISOString().split("T")[0],
author:"OneEditor",
excerpt:content.slice(0,150),
content
}

console.log("Copy this into blogs.json")
console.log(JSON.stringify(blog,null,2))

alert("Blog generated. Check console.")
}

return(

<section style={{padding:"120px 0"}}>

<div className="container" style={{maxWidth:800}}>

<h1>Add Blog</h1>

<input
placeholder="Blog Title"
onChange={e=>setTitle(e.target.value)}
/>

<input
placeholder="Slug (seo-url)"
onChange={e=>setSlug(e.target.value)}
/>

<input
placeholder="Image URL"
onChange={e=>setImage(e.target.value)}
/>

<textarea
placeholder="Blog Content"
rows={10}
onChange={e=>setContent(e.target.value)}
/>

<button
className="btn btn-primary"
onClick={generateBlog}
>
Generate Blog JSON
</button>

</div>

</section>

)
}