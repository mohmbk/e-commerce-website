


import './homep5.css'


function Homep5() {
  
  const product2 =[

    {
        name: "Blue Plain Shirt",
        price: "$49.00",
        imgId: "/product1.jpg"
     },

     {
        name: "Dark Blue Shirt",
        price: "$89.00",
        imgId: "/product2.jpg"
     },

     {
        name: "Outcast T Shirt",
        price: "$19.00",
        imgId: "/product3.jpg"
     },

     {
        name: "Polo Plain Shirt",
        price: "$29.00",
        imgId: "/product4.jpg"
     },
  ]

  return (
    <>
        
      <section className='p5'>
          <div>
              <h2 className='producttext'>TOP SELLERS</h2>
              <p className='producttext'>Browse our top-selling products</p>
          </div>

          <div className='p5div'>
                  {product2.map((p) => (

                    <div className='product2'>
                      <img src={p.imgId} alt=""  className='p5img'/>
                      <h4 className='producttext'>{p.name}</h4>
                      <p  className='producttext exept'>{p.price}</p>
                    </div>

                  ))} 
          </div>

          
                <button className='p5btn'>SHOP NOW</button>
          
      </section>

      <br /><br /><br />
    </>
  )
}

export default Homep5