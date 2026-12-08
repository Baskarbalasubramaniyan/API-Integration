import { BrowserRouter, Routes, Route, Form } from "react-router-dom";
import Navbar from "./components/navbar";
import Products from "./components/products";
import Cart from "./components/cart";
import ProductOne from "./components/productone";
import Cartone from "./components/cartOne";
import Apiproduct from "./components/apiproduct";
import { ApiIntegration } from "./components/p1";
import { ParentCom } from "./components/contextApi/parentCom";
import { Parent } from "./components/contextApi/parent";
import { UserComponent } from "./Users";
import { Apiform } from "./components/Form API/form";

function Addtocart() {
  return (
    // <BrowserRouter>
    //   <div className="heading">
    //     <h3>Shopping Zone</h3>
    //   </div>

    //   <Navbar />

    //   <Routes>
    //     <Route path="/" element={<Products />} />
    //     <Route path="/cart" element={<Cart />} />
    //   </Routes>
    // </BrowserRouter>

    <BrowserRouter>
      <div className="heading">
        <h3>Flipkart</h3>
      </div>

      <Navbar />

      <Routes>
        {/* <Route path="/" element={<ProductOne/>}></Route> */}
        {/* <Route path="/cart" element={<Cartone/>}></Route> */}
        {/* <Route path="/" element={<Apiproduct/>}></Route> */}
        {/* <Route path="/" element={<ApiIntegration/>}></Route> */}
        {/* <Route path="/" element={<ParentCom />}></Route> */}
        {/* <Route path="/" element={<Parent />}></Route> */}
        <Route path="/" element={<UserComponent />}></Route>
        {/* <Route path="/form" element={<Apiform />}></Route> */}

      </Routes>
    </BrowserRouter>
  );
}

export default Addtocart;
