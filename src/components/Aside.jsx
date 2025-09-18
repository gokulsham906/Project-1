import React from 'react'
import {FaBook,FaReact,FaRocket}from "react-icons/fa"


const links= [
    {
        name:"vite Documentation",
        icon: <FaBook/>,
        href: "#",
    },

    {
        name:"React Guide",
        icon: <FaBook/>,
        href: "#",
    },
    

    {
        name:"Frontend Trends",
        icon: <FaBook/>,
        href: "#",
    },
    
    
]
const Aside = () => {
  return (
    <aside className="container bg-gray-200 rounded ml-20">
        <h2 className="text-xl font-bold">Relatable links</h2>
        <ul className= " mt-2 space-y-2 ">
            {links.map(link =>(
                <li>
                    <a 
                    href={link.href} className="flex items-center text-blue-500 gap-1 hover:underline">{link.icon}{link.name}</a>
        
            
        </li>


            ))}
            
        </ul>
       
    </aside>
  )
}

export default Aside