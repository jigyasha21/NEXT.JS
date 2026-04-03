import Link from 'next/link'
import React from 'react'

function Navbar() {
  return (
    <>
    
    <nav className=' bg-blue-900 text-white py-3'>
      <ul className='flex gap-5 justify-center'>
        <li><Link href="/">Home</Link></li>
        <li><Link href="/about">About</Link></li>
        <li><Link href="/contact">Contact</Link></li>

      </ul>
    </nav>
    </>
  )
}

export default Navbar
