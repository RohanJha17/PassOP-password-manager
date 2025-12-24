import React from 'react'

const Navabr = () => {
  return (
    <nav className='bg-green-200 fixed top-0 w-full'>
        <div className="my-container px-5 py-3 flex justify-between items-center">
            <div className="logo font-bold text-2xl">
                <span className='text-green-500'> &lt;</span>
                <span>Pass</span>
                <span className='text-green-500'>OP/&gt;</span>
            </div>

            <div>
                <a
                    href="https://github.com/RohanJha17"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex justify-center items-center gap-2 bg-green-500 hover:bg-green-600 py-2 px-4 rounded-full cursor-pointer ring-1 ring-black"
                    >
                    <img className="w-6" src="/icons/github.svg" alt="github logo" />
                    <span className="font-semibold text-[16px]">GitHub</span>
                </a>

            </div>
        </div>
    </nav>
  )
}

export default Navabr
