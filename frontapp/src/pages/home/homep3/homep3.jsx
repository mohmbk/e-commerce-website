

import './homep3.css'


function Homep3() {
  

  return (
    <>
        
      <section className='p3'>
        <div className='p3div'>
            <div className='left'>
                <img src="/icon.png" alt="" />
                
            </div>

            <div className='right'>
                <h4>Free Shipping</h4> <br />
                <p className='gray' > Enjoy free shipping on all orders above $100</p>
            </div>
        </div>

        <div className='p3div'>
              <div className='left'>
                <img src="/icon2.png" alt="" />
                
            </div>

            <div className='right'>
                <h4>SUPPORT 24/7</h4> <br />
                <p  className='gray'>Our support team is there to help you for queries</p>
            </div>
        </div>

        <div className='p3div'>
          <div className='left'>
                <img src="/icon3.png" alt="" />
                
            </div>

            <div className='right'>
                <h4>30 DAYS RETURN</h4> <br />
                <p  className='gray'> Simply return it within 30 days for an exchange.</p>
            </div>
              
        </div>

        <div className='p3div'>

          <div className='left'>
                <img src="/icon4.png" alt="" />
                
            </div>

            <div className='right'>
                <h4>100% PAYMENT SECURE</h4> <br />
                <p  className='gray'> Our payments are secured with 256 bit encryption</p>
            </div>
              
        </div>
      </section>
    </>
  )
}

export default Homep3