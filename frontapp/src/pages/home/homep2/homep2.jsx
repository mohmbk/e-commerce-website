

// import { useState , useEffect} from 'react'
import './homep2.css'


function Homep2() {
  

    // const [products, setProducts] = useState([]);
    

  //  useEffect(()=>{
  //    fetch("https://fakestoreapi.com/products?limit=20")
  //    .then (res => res.json())
  //    .then (data => setProducts(data))
  //   .catch(() => console.log("rak ghalt"))

  // },[])

   const products = [
    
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
        
      <section className='p2'>

        <h1 className='p2tittle'>Discover NEW Arrivals</h1> <br />
      <p className='p2tittle p2text'>Recently added shirts!</p> <br />
      <div className='products'>
          
       {products.map((p) => (

           <div className='product'>
              <img src={p.imgId} alt=""  className='productimg'/>
              <h4 className='producttext'>{p.name}</h4>
              <p  className='producttext exept'>{p.price}</p>
           </div>

       ))} 
       
          
      </div>
      </section>
    </>
  )
}

export default Homep2