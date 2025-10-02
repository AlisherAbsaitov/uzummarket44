import React, { useEffect, useState } from "react";

import { axiosInstanse } from "../api/axios";
import Card from "../components/Card";
export default function Cards() {
  const [data, setData] = useState([]);

  const getData = async () => {
    try {
      let response = await axiosInstanse.get("/main/");
      if (response.status !== 200) {
        throw new Error("Ma'lumot kelmadi");
      }

      setData(response.data.payload);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <section>
      <div className="container mx-auto">
        {data.length !== 0 ? (
          data.map((val, index) => {
            return (
              <div key={index}>
                <h3 className="mt-[15px] mb-[15px] text-[40px] font-black text-red-500">
                  {val.title}
                </h3>
                <ul className="flex gap-x-[40px] flex-wrap gap-y-[15px]">
                  <Card productList={val.productList} />
                </ul>
              </div>
            );
          })
        ) : (
          <h1>Loading...</h1>
        )}
      </div>
    </section>
  );
}
