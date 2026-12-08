import { useEffect, useState } from "react";

function FormJSX() {
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [userdata,setuserdata]=useState(JSON.parse(localStorage.getItem("User"))|| [])


  function Handle(e){
    e.preventDefault()

    let NewObj ={
      name,
      email,
      password,
    }

    if(!name || !email || !password){
      return alert("Enter Your Details")
    }
    setuserdata([...userdata,NewObj])

    setname("")
    setemail("")
    setpassword("")

  }

  useEffect(()=>{
    console.log(userdata);
    
    localStorage.setItem("User",JSON.stringify(userdata))
  },[userdata])


  return (
    <>
      <form onSubmit={Handle}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => {
            setname(e.target.value);
          }}
        />
        <input
          type="text"
          placeholder="Email"
          value={email}
          onChange={(e) => {
            setemail(e.target.value);
          }}
        />
        <input
          type="text"
          placeholder="Password"
          value={password}
          onChange={(e) => {
            setpassword(e.target.value);
          }}
        />

        <button>Submit</button>
      </form>
    </>
  );
}

export default FormJSX