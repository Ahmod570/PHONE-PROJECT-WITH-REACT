import React, { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

export const WishList = () => {
  const [wishList, setWishList] = useState([]);

  useEffect(() => {
    const storedWishList = JSON.parse(localStorage.getItem("wishList")) || [];
    setWishList(storedWishList);
  }, []);

  const handleRemoveItem = (id) => {
    const updatedList = wishList.filter((item) => item.id !== id);

    setWishList(updatedList);
    localStorage.setItem("wishList", JSON.stringify(updatedList));

    toast.success("Removed from Favourite List!", {
      position: "top-center",
    });
  };

  const handleRemoveAll = () => {
    localStorage.removeItem("wishList");
    setWishList([]);

    toast.success("Favourite Listcleared!", {
      position: "top-center",
    });
  };

  return (
    <div className="px-6 py-8">
      {/* Toast container */}
      <Toaster />

      <h2 className="text-2xl font-bold mb-5">My Favourite List</h2>

      {wishList.length === 0 ? (
        <p className="text-gray-500">No items in your favourite list.</p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 bg-black text-white p-10">
            {wishList.map((wish) => (
              <div
                key={wish.id}
                className="border p-7 rounded-xl shadow-md hover:shadow-lg transition relative"
              >
                {/* Remove button */}
                <button
  onClick={() => handleRemoveItem(wish.id)}
  className="absolute bottom-1 right-40 bg-red-500 justify-center hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
>
  Remove
</button>


                <img
                  src={wish.image}
                  alt={wish.name}
                  className="w-full h-48 object-contain rounded-xl bg-black"
                />
                

                <div className="p-4 space-y-2">
                  <h3 className="text-lg font-semibold">{wish.name}</h3>
                  <p className="text-sm text-gray-400">{wish.brand}</p>
                  <p className="text-sm text-gray-500">
                    {wish.releaseDate || "Release date unavailable"}
                  </p>

                  <div className="text-sm mt-2">
                    <p>
                      <strong>Storage:</strong> {wish.mainFeatures?.storage}
                    </p>
                    <p>
                      <strong>Display:</strong> {wish.mainFeatures?.displaySize}
                    </p>
                    <p>
                      <strong>Chipset:</strong> {wish.mainFeatures?.chipSet}
                    </p>
                  </div>
                </div>
              </div>
              
            ))}
            
          </div>

          <button
            onClick={handleRemoveAll}
            className="mt-5 w-1/3 bg-red-500 hover:bg-red-600 text-white py-2 rounded"
          >
            Remove All
          </button>
        </>
      )}
    </div>
  );
};
export default WishList;