

import './footer.css'
import { Link } from "react-router-dom"

function Footer() {
  

  return (
    <>
        <footer className='footer'>
            <div className='up'>
                <div className='footerdiv'>
                    <h3>Company info</h3>
                    <p>About us</p>
                    <p>Latest Posts</p>
                    <p>Contact Us</p>
                    <p>Shop</p>
                </div>

                <div className='footerdiv'>
                    <h3>help links</h3>
                    <p>Tracking</p>
                    <p>Order Status</p>
                    <p> Delivery</p>
                    <p>Shipping Info</p>
                    <p>FAQ</p>
                </div>

                <div className='footerdiv'>
                    <h3>useful links</h3>
                    <p>Special Offers</p>
                    <p>Gift Cards</p>
                    <p>Advetising</p>
                    <p>Terms of Use</p>

                </div>

                <div className=' exeption'>
                    <h3 className='footertittle'>get in the know</h3> <br />
                    <div className='inpdiv'>
                       <input type="email" placeholder='Enter email' required className='inpt'/>
                       <img src="/arrow.png" alt="" />
                    </div>

                </div>
            </div>

            <div className='down'>
                    <div className='downleft'>
                        <p>© 2020 eCommerce, Made by DeoThemes.</p> 
                        <p>Privacy Policy Terms & Conditions</p>
                    </div>

                    <div>
                        <img src="/visa.jpg" alt="" />
                        <img src="/united.jpg" alt="" />
                        <img src="/paypal.jpg" alt="" />
                        <img src="/visa2.jpg" alt="" />
                    </div>
            </div>
        </footer>
      
    </>
  )
}

export default Footer