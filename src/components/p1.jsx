
import { useEffect, useState } from "react";
import { BaseUrl } from "../api/baseUrl";
import "../index.css";

export function ApiIntegration() {
  const [data, setdata] = useState([]);

  useEffect(() => {
    BaseUrl.get("/products")
      .then((res) => {
        setdata(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  return (
    <div className="table-container">
      <h2>Product Details</h2>

      <table className="product-table">
        <thead>
          <tr>
            <th>S.No</th>
            <th>Product Name</th>
            <th>Description</th>
          </tr>
        </thead>

        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={3}>No Data Found</td>
            </tr>
          ) : (
            data.map((item, index) => {
              let { title, description } = item;

              return (
                <tr key={item.id}>
                  <td>{index + 1}</td>
                  <td className="product-title">{title}</td>
                  <td>{description}</td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}



// function DemoCom(params) {
  
//    const [state , setState] = useState(0)

//    return (<>
   
//     <ApiIntegration/>
//     <ApiIntegration/>
//     <ApiIntegration/>
//     <ApiIntegration/>
//     <ApiIntegration/>
//     <ApiIntegration/>
//     <ApiIntegration/>
//     <ApiIntegration/>
//    </>
//    )
// }