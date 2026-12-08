import { createContext, useState } from "react";
import { ChildBala, Childbaskar, ChildJeyanthi, Childkarthika } from "./child";

export const api = createContext(null);

export function Parent() {
  const [data, setdata] = useState("Welcome Back");
  const [count, setcount] = useState(0);

  return (
    <>
          <api.Provider value={{ data, setdata, count, setcount }}>
        <Childbaskar />
        <br />
        <br />
        <Childkarthika />
        <br />
        <br />

        <ChildBala />
        <br />
        <br />

        <ChildJeyanthi />
      </api.Provider>
    </>
  );
}
