import axios from "axios";
import { useEffect, useState } from "react";

function Apiproduct(){

  const [product,setproduct]=useState([])

  useEffect(()=>{
    axios.get("https://fakestoreapi.com/products").then((products)=>{
      console.log(products.data);
      
      setproduct(products.data)
    }).catch((err)=>{
      console.log(err);
      
    })
  },[])

  return(
    <>
      <div className="products">
        {product.map((item)=>{
          return(
            <div  className="card" key={item.id}>
              <img src={item.image} style={{width:150}}></img>
              <h2>{item.title}</h2>
              <p>{item.price}</p>
              <button>Order Now</button>
            </div>
          )
        })}
      </div>
    </>
  )
}

export default Apiproduct