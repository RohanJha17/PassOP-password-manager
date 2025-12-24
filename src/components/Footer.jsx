import React from 'react'

const Footer = () => {
  return (
    <div className='bg-slate-900 w-full'>
      <div className="logo font-bold text-center text-2xl py-2">
          <span className='text-green-500'> &lt;</span>
          <span className='text-white'>Pass</span>
          <span className='text-green-500'>OP/&gt;</span>
      </div>
      <div className='flex flex-col justify-center items-center gap-1 text-white text-xs py-2'>
        <p>Copyright &copy; - 2025. All right reserved.</p>
        <p className='flex justify-center items-center'>Created with <img className='w-5 mx-1' src="icons/heart.png" alt="heart" /> by RohanJha</p>
      </div>
    </div>
  )
}

export default Footer
