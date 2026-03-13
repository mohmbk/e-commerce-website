


import './aboutp4.css'


function Aboutp4() {
  
  const comments = [
    {
        img1 : "/comment.jpg" ,
        img2 : " /sign.png",
        text : "I got a wrong shirt so I contacted them and they happily offered me a refund. I will surely shop from them again." ,
        name : "James"
    }, 

    {
        img1 : "/comment.jpg" ,
        img2 : " /sign.png",
        text : "I got a wrong shirt so I contacted them and they happily offered me a refund. I will surely shop from them again." ,
        name : "James"
    },

    {
        img1 : "/comment.jpg" ,
        img2 : " /sign.png",
        text : "I got a wrong shirt so I contacted them and they happily offered me a refund. I will surely shop from them again." ,
        name : "James"
    },
  ]
  return (
    <>
        <section className='aboutp4'>
            <h1 className='producttext'>Testimonials</h1> <br /><br /><br /><br /><br />

            <div className='comments'>
                  {comments.map((p) => (

                    <div className='comment'>
                        <div className='leftcomment'>
                            <img src={p.img1} alt="" className='commentimg'/>
                        </div>

                        <div className='rightcomment'>
                            <div>
                              <img src={p.img2} alt="" />
                            <p>I got a wrong shirt so I contacted them and they happily offered me a refund. I will surely shop from them again.</p>
                            </div>
                            <br /> <br />
                            <h4>{p.name}</h4>
                        </div>
                        
                    </div>
                    

                

                  ))} 

                  
            </div>

            
        </section>
        <br /><br /><br /><br /><br /><br /><br /><br /><br /><br />
      
    </>
  )
}

export default Aboutp4