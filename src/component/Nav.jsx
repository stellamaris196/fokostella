import React from "react"
import {Link} from 'react-router-dom'


const Nav = () => {
return (

<div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-white rounded-lg px-8 py-3 flex items-center gap-8 shadow-lg w-fit " >
        
      <section className="flex items-center gap-2">
        <img src="/newreact.png" alt="" />
        
        <p className="text-blue-600 font-bold text-lg">FOKOREMOVALS</p>
        </section>
      <section className="flex items-center gap-6">
        <Link to='/' className="text-blue-600 font-semibold" >Home</Link>
        <Link to='/service' className="text-gray-700 hover:text-blue-600">Service</Link>
        <Link to='/contact' className="text-gray-700 hover:text-blue-600">Contact</Link>
      </section>
      <section>
       
      </section>
    

    </div>
)
}
export default Nav

