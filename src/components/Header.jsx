import React from 'react'

const Header = () => {
  return (
    <header
    className="h-96 bg-cover bg-centre flex items-center justify-center text-white"
    style={{
        backgroundImage:"url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqZx_g2K2F99ksuxib171hL0hfKx8c8OopjQ&s')",
    }}>
        <h1 className="text-4xl font-bold
        bg-black/50 rounded-lg backdrop-blur-sm p-4 ">welcome to my website</h1>
    </header>
  )
}

export default Header