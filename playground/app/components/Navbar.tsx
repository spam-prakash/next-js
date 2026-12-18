import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <div className='flex flex-row justify-between items-center p-4 bg-blue-950 sticky top-0 left-0'>
        <div>
            <h1 className="text-5xl text-white font-bold p-2">
                Prakash
            </h1>
        </div>

        <div className='flex flex-row justify-between gap-5 font-bold text-xl' >
           <Link href="/"><h2 className='hover:underline hover:text-gray-600 transition-all duration-3'>Home</h2></Link>
           <Link href="/about"><h2 className='hover:underline hover:text-gray-600 transition-all duration-300'>About</h2></Link>
           <Link href="/contact"><h2 className='hover:underline hover:text-gray-600 transition-all duration-3'>Contact</h2></Link>
           <Link href="/gallery"><h2 className='hover:underline hover:text-gray-600 transition-all duration-3'>Gallery</h2></Link>
        </div>
    </div>
  )
}

export default Navbar