import { useEffect } from "react";
import { BaseUrl } from "./api/baseUrl";

export function UserComponent(params) {
  function getData() {
    BaseUrl.get("/")
      .then((res) => {
        console.log(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }

  useEffect(() => {
    getData();
  }, []);

  return (
    <>
      <div>hi hello</div>
    </>
  );
}
