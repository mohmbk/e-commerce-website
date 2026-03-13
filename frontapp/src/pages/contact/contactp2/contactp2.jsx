

import './contactp2.css'


function Contactp2() {
  

  return (
    <>
        
      <section className='contactp2'>
          <section className='contactdiv'>

                <div className='contactleft'>
                  <h1>We would love to hear from you.</h1> <br />
                  <p className='span2'>If you have any query or any type of suggestion, you can contact us here. We would love to hear from you.</p> <br />

                    <form className='inputdiv'>

                        <div className='inpdiv'>
                          <div className='khra'>
                            <label htmlFor="">Name :</label> <br />
                            <input type="text" placeholder='enter ur name' required className='input'/>
                          </div>

                          <div className='khra'>
                            <label htmlFor="">Email :</label> <br />
                            <input type="email" placeholder='enter ur email' required  className='input'/>
                          </div> 

                        </div>

                        <div className='message'>
                          <label htmlFor="">Message :</label> <br />
                        <input type="text" required className='input2' />
                        </div>

                    </form>

                    <button className='contactbtn'>SEND MESSAGE</button>
                </div>

                <div className='contactright'>


                </div>
          </section>
      </section>
    </>
  )
}

export default Contactp2