import { useContext, useEffect, useState } from "react";
import { api } from "./parent";

export function Childbaskar() {
  const getData = useContext(api);

  let { data, setdata, count, setcount } = getData;
  return (
    <>
      <h3>{data} Baskar</h3>

      <button
        onClick={() => {
          setcount((prev) => {
            return prev + 1;
          });
        }}
      >
        Counter {count}
      </button>
      <button
        onClick={() => {
          setdata("hello");
        }}
      >
        Counter {data}
      </button>
    </>
  );
}

export function Childkarthika() {
  const getData = useContext(api);

  let { data, setdata, count, setcount } = getData;
  return (
    <>
      <h4>{data} Karthika</h4>
    </>
  );
}
export function ChildBala() {
  // const getData = useContext(api);

  // let { data, setdata, count, setcount } = getData;

  const [UserData, setUserData] = useState(
    JSON.parse(localStorage.getItem("userDetails")) || [],
  );

  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");

  function Handle(e) {
    e.preventDefault();
    
    let UserObject = {
      name,
      email,
      password,
      id: Date.now(),
    };


     if(!name || !email ){

         return alert("enter you'r field")

     }

     
    setUserData([...UserData, UserObject]);

    setname("");
    setemail("");
    setpassword("");
  }

  useEffect(() => {
    // console.log(UserData);
    localStorage.setItem("userDetails", JSON.stringify(UserData));
  }, [UserData]);

  console.log(UserData);

  return (
    <>
      {/* <h3>{data} Bala</h3> */}

      <form onSubmit={Handle}>
        <input
          type="text"
          placeholder="name"
          value={name}
          onChange={(e) => {
            setname(e.target.value);
          }}
        />
        <br />
        <br />

        <input
          type="text"
          placeholder="email"
          value={email}
          onChange={(e) => {
            setemail(e.target.value);
          }}
        />
        <br />
        <br />
        <input
          type="text"
          placeholder="password"
          value={password}
          onChange={(e) => {
            setpassword(e.target.value);
          }}
        />

        <br />
        <br />
        <button>click</button>
      </form>

      <h1>UserData</h1>

      <table>
        <thead>
          <tr>
            <th>S.no</th>
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {UserData.length === 0 ? (
            <tr>
              <td colSpan={4}>No Data Found</td>
            </tr>
          ) : (
            <>
              {UserData &&
                UserData.map((item) => {
                  let {} = item;
                })}
            </>
          )}
        </tbody>
      </table>
    </>
  );
}

export function ChildJeyanthi() {
  return <></>;
}
