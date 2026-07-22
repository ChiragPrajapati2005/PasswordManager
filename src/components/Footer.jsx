import React from 'react'

const Footer = () => {
  return (
    <div className='bg-slate-700 flex flex-col justify-center items-center fixed bottom-0 w-full gap-1.5 text-white'>
      <div className='logo font-bold text-2xl text-white'>
         <span className='text-green-600 text-2xl'>&lt;</span>
         Pass
         <span className='text-green-600 text-2xl'>OP/&gt;</span></div>
      <div className='flex items-center justify-center gap-1.5'>
         Created with <img src="heart.png" alt="" width="20" /> by Chirag Prajapati
      </div>
    </div>
  )
}

export default Footer

