import { createContext, useState } from "react";
import { ChildFour, ChildOne, ChildThree, ChildTwo } from "./childCom";

export const contextApi = createContext(null);

export function ParentCom() {
  const [data, setdata] = useState("hi hello");
  const [count, setcount] = useState(0);

  return (
    <>
      <contextApi.Provider value={{ data, setdata, count, setcount }}>
        <ChildOne />
        <br />
        <br />
        <ChildTwo />
        <br />
        <br />

        <ChildThree />
        <br />
        <br />

        <ChildFour />
      </contextApi.Provider>
    </>
  );
}
