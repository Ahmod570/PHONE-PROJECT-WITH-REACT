import React, { useEffect, useState } from "react";
import PhoneCard from "../Components/Home/PhoneCard";

export const Home = () => {
  const [phones, setPhones] = useState([]);

  console.log(phones, "Phones");

  useEffect(() => {
    fetch("https://openapi.programming-hero.com/api/phones?search=a")
      .then((response) => response.json())
      .then((data) => setPhones(data.data));
  }, []);

  return (
    <>
      <div className="grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1  gap-10 px-[10%]">

        {phones.map((phone) => (
          <>
            <PhoneCard phone={phone} key={phone.slug}/>
          </>
        ))}

      </div>
    </>
  );
};
