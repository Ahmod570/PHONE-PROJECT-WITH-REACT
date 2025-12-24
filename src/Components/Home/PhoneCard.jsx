import React from "react";
import { Link } from "react-router";

function PhoneCard({ phone }) {
  const {image,phone_name} = phone
  return (
    <>
      <div className="card bg-base-200 rounded-xl border-gray-200 border-2 p-5  shadow-lg ">
        <figure>
          <img className="rounded-xl" src={image} alt="Shoes" />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{phone_name}</h2>
          <Link to={`${phone.slug}`}>
            <div className="card-actions mt-2 justify-center">
              <button className="btn btn-primary">Details</button>
            </div>
          </Link>
        </div>
      </div>
    </>
  );
}

export default PhoneCard;
