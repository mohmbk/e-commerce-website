


import './nav.css'
import { Link } from "react-router-dom"

function Navbar() {
  

  return (
    <>
        <nav className='navbar'>

            <div className='navleft'>

                <h1>NorthStar</h1>
                <ul className='list'>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/about">about</Link></li>
                    <li><Link to="/contact">Contact us</Link></li>
                </ul>
            </div>

            <div className='navright'>
                <img src="/bnadem.png" alt="" />
                <img src="/option.png" alt="" />

            </div>
        </nav>
      
    </>
  )
}

export default Navbar