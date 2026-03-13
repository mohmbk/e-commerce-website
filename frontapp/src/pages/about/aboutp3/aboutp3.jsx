


import './aboutp3.css'


function Aboutp3() {
  
  const founders = [

    {
        img : "/person1.jpg",
        name : "HM Jawad",
    },

    {
        img : "/person2.jpg",
        name : "Furqan Abid",
    },

    {
        img : "/person3.jpg",
        name : "Abdullah Ah",
    },

    { 
        img : "/person4.png",
        name : "Abrar Khan",
    },
  ]

  return (
    <>
        <section className='aboutp3'>
            <h1>The Founders</h1>

          <div className='foundercontainer'>
                {founders.map((p) => (

                  <div className='founder'>
                    <img src={p.img} alt=""   className='founderimg'/> <br />
                    <p className='exept2' >{p.name}</p>
                  </div>

                ))} 
                
            </div>
        </section>
      
    </>
  )
}

export default Aboutp3