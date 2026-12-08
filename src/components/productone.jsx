import { useEffect, useState } from "react";
import "../index.css"

function ProductOne(){

    const [product]= useState([
        {
      id: 1,
      name: "Vivo",
      price: 20000,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNE5QduDxBKGkCmjOXsyqSvoNb4RrLtIVBO_i_L0wIKg&s=10",
    },
    {
      id: 2,
      name: "Oppo",
      price: 15000,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-MuJ4zREZfY1YAeOhT2uEH6Y4_qzELeIPgJftw1Fbtg&s=10",
    },
    {
      id: 3,
      name: "Samsung",
      price: 30000,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqRzwwcYkyen_Vy7XH-zC_inb0_UPUx5cuzf80tMftQQ&s",
    },
    {
      id: 4,
      name: "Apple",
      price: 10000,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5wFNrpQDZ-hlemiZfJ8Rp7coML0hBXestnZzQtkGscA&s",
    },
    {
      id: 5,
      name: "Realme",
      price: 30000,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNMC_Je_8Uq9Jg7Qa8KJon7nB-ofkU7iPuTG8Dtoo0DQ&s=10",
    },
    {
      id: 6,
      name: "Headphone",
      price: 1200,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBvSVhjoDaw9FTsjZtFpwani4lMusBTctgvOWzH2Il6A&s",
    },
    {
      id: 7,
      name: "Airdopes",
      price: 1500,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkCH--Ps_hR89AK_Bm4FcO3cHRC1Edga9VefUgwTBkhA&s=10",
    },
    {
      id: 8,
      name: "Charger",
      price: 999,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzg_LDGKU5aaE2m0gWW1F3RaNrS5_b4V0tzOZ8PxEWiQ&s=10",
    },
    {
      id: 9,
      name: "Back Cover",
      price: 300,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8AmoGpOfi6BEgPXxlAgyf7Lxnd5EZdqZvcOH4kapShg&s=10",
    },
    {
      id: 10,
      name: "Watches",
      price: 700,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkw4TQ2d3hyWr9rW6qYfejVIjoWDIuDNprmL06ObgFLQ&s=10",
    }
    ])

    useEffect(()=>{
        localStorage.setItem("Products",JSON.stringify(product))
    },[product])

    function addtocart(item){
        let cart = JSON.parse(localStorage.getItem("Cart")) || []

        const existingProduct = cart.find((cartItem)=> cartItem.id === item.id)

        if (existingProduct) {
            cart = cart.map((cartItem)=>
            cartItem.id === item.id ? {...cartItem, quantity: cartItem.quantity + 1}: cartItem)
        }else{
            cart.push({...item, quantity:1})
        }

        localStorage.setItem("Cart", JSON.stringify(cart))
        alert(`${item.name} added to cart!!`)
    }

    return(
        <div className="products" id="products">
            {product.map((item)=>(
                <div className="card" key={item.id}>
                    <img src={item.img} />
                    <h3>{item.name}</h3>
                    <p>Rs. {Number(item.price).toLocaleString("en-IN")}</p>
                    <button onClick={()=> addtocart(item)}>Add to Cart </button>
                </div>
            ))}
        </div>
    )
}

export default ProductOne
