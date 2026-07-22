import React from 'react'

const Navbar = () => {
  return (
    <nav className=' bg-slate-700'>
      <div className="mycontainer flex justify-between items-center p-5 h-16">
      <div className='logo font-bold text-2xl text-white'>
         <span className='text-green-600 text-2xl'>&lt;</span>
         Pass
         <span className='text-green-600 text-2xl'>OP/&gt;</span></div>
      {/* <ul className='flex gap-4 text-white'>
        <a className='hover:font-bold' href="/"><li>Home</li></a>
        <a className='hover:font-bold' href="/about"><li>About</li></a>
        <a className='hover:font-bold' href="/contact"><li>Contact</li></a>
      </ul> */}
      <a href="https://github.com/ChiragPrajapati2005/passOP---your-own-password-manager" target="_blank" rel="noopener noreferrer">
        <button className='text-white bg-green-600 my-5 rounded-full px-2.5 flex gap-2 items-center cursor-pointer ring-1 ring-white'><img className='w-10 p-1 ' src="public/github-logo.png" alt="" />
          <span className='font-bold flex '>Github</span></button>
      </a>
      </div>
    </nav>
  )
}

export default Navbar

