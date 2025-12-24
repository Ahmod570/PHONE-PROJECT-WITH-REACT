import toast from "react-hot-toast";
import { useLoaderData } from "react-router";

export const PhoneDetails = () => {
  const { data } = useLoaderData();
  console.log(data);
  const { name, image, brand, releaseDate, mainFeatures, others, slug } =
    data || {};

  const addToWishList = () => {
    let arrOfWishList = [];

    const getWishList = JSON.parse(localStorage.getItem("wishList"));

    if (!getWishList) {
      arrOfWishList.push(data);
      localStorage.setItem("wishList", JSON.stringify(arrOfWishList));
      toast.success("Add to wish List");
    } else {
      const isExit = getWishList.find((list) => list.slug === slug);
      if (isExit) {
        toast.error("Already Exit");
      } else {
        arrOfWishList.push(...getWishList, data);
        localStorage.setItem("wishList", JSON.stringify(arrOfWishList));
        toast.success("Add to Favourite List");
      }
    }

    console.log(getWishList);
  };

  return (
    <>
      <div className="max-w-4xl mx-auto p-6     bg-black  rounded-xl shadow">
        {/* Header Section */}
        <div>
          <div className="flex   md:flex-row justify-center items-center gap-6">
          <img 
            src={image} 
            alt={name}
            className="w-64 h-auto rounded-lg shadow"
          />

          <div>
            <h2 className="text-3xl font-bold">{name}</h2>
            <p className="text-gray-600 text-lg mt-1">Brand: {brand}</p>

            <p className="mt-2">
              Release Date:{" "}
              {releaseDate ? (
                <span className="font-semibold">{releaseDate}</span>
              ) : (
                <span className="text-red-500">Not Released Yet</span>
              )}
            </p>
          </div>
        </div>

         

         <div className="flex  mt-4 bg-black"> 
          {/* Main Features */}
        <div className=" p-5 rounded-lg shadow">
          <h3 className="text-2xl font-semibold mb-3">Main Features</h3>

          <p>
            <span className="font-semibold">Storage:</span>{" "}
            {mainFeatures?.storage}
          </p>
          <p>
            <span className="font-semibold">Display Size:</span>{" "}
            {mainFeatures?.displaySize}
          </p>
          <p>
            <span className="font-semibold">Chipset:</span>{" "}
            {mainFeatures?.chipSet}
          </p>
          <p>
            <span className="font-semibold">Memory:</span>{" "}
            {mainFeatures?.memory}
          </p>

          <div className="mt-3">
            <span className="font-semibold">Sensors:</span>
            <ul className="list-disc ml-6 mt-1">
              {mainFeatures?.sensors?.map((sensor, i) => (
                <li key={i}>{sensor}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Others */}
        {others && (
          <div className=" p-5 rounded-lg shadow">
            <h3 className="text-2xl font-semibold mb-3">Others</h3>

            {Object.entries(others).map(([key, value]) => (
              <p key={key}>
                <span className="font-semibold">{key}:</span> {value}
              </p>
            ))}
          </div>
        )}


         </div>
      </div>
<div className="flex justify-center" onClick={() => addToWishList()}>
            <button className="btn-success bg-red-500 text-white font-bold hover:bg-red-600 btn w-[40%] ">Add To Favourite</button>
          </div>
       
         </div>





       

    </>
  );
};
