import { useContext } from "react";
import { contextApi } from "./parentCom";

function ChildOne(params) {
  const getData = useContext(contextApi);

  console.log(getData.data);

  let { data, setdata, count, setcount } = getData;

  return (
    <>
      childOne {getData.data}
      <button
        onClick={() => {
          setcount((prev) => {
            return prev + 1;
          });
        }}
      >
        click Count {count}
      </button>
    </>
  );
}
function ChildTwo(params) {
  return <>childTwo</>;
}
function ChildThree(params) {
  return <>childThree</>;
}
function ChildFour(params) {
  return <>childFour</>;
}

export { ChildOne, ChildTwo, ChildThree, ChildFour };
