import React, { useState } from "react";
import { FaHeart } from "react-icons/fa";
export default function LikeProducts() {
  const [likeProducts, setLikeProducts] = useState(
    JSON.parse(localStorage.getItem("produts")) || []
  );
  const [likeIdProducts, setLikeIdProducts] = useState(
    JSON.parse(localStorage.getItem("idProduts")) || []
  );

  const likeProduct = (product) => {
    console.log(product);

    let updateLikeProducts = [...likeProducts];
    let updateLikeIDProducts = [...likeIdProducts];

    updateLikeProducts = updateLikeProducts.filter((val) => {
      return val.productId != product.productId;
    });

    // id
    updateLikeIDProducts = updateLikeIDProducts.filter((val) => {
      return val != product.productId;
    });
// 
    setLikeProducts(updateLikeProducts);
    setLikeIdProducts(updateLikeIDProducts);

    localStorage.setItem("produts", JSON.stringify(updateLikeProducts));
    localStorage.setItem("idProduts", JSON.stringify(updateLikeIDProducts));
  };

  const aksiyalar = (badges) => {
    return badges.map((value, index) => {
      return (
        <React.Fragment key={index}>
          {value.id == 387 ? (
            <span className="bg-green-500 text-white px-2 py-0.5 rounded">
              Super narx
            </span>
          ) : value.id == 385 ? (
            <span className="bg-pink-500 text-white px-2 py-0.5 rounded">
              Распродажа
            </span>
          ) : value.id == 41 ? (
            <span className="bg-yellow-500 text-white px-2 py-0.5 rounded">
              Original
            </span>
          ) : (
            ""
          )}
        </React.Fragment>
      );
    });
  };

  return (
    <ul className="flex gap-x-[20px]">
      {likeProducts.length !== 0
        ? likeProducts.map((val, index) => {
            console.log(val);

            return (
              <li className="w-64 bg-white rounded-xl shadow-md overflow-hidden border">
                {/* Rasm */}
                <div className="relative">
                  <div className="relative">
                    <img
                      src={val.image}
                      alt="SvetoCopy"
                      className="w-full h-56 object-cover"
                    />

                    <FaHeart
                      onClick={() => {
                        likeProduct(val);
                      }}
                      className="absolute top-[10px] right-[10px] text-red-500"
                    />

                    <div className=" absolute left-[10px] bottom-[2px]">
                      {/* Teglar */}
                      <div className="flex gap-1 text-xs mb-2">
                        {aksiyalar(val.badges)}
                      </div>
                    </div>
                  </div>

                  {/* Mahsulot ma'lumotlari */}

                  {/* Narx */}
                  <div className="p-[5px]">
                    <div className="flex items-baseline gap-2">
                      <span className="text-purple-700 text-lg font-bold">
                        {val.sellPrice}
                      </span>
                      <span className="line-through text-gray-400 text-sm">
                        {val.fullPrice}so'm
                      </span>
                    </div>

                    {/* Oylik to'lov */}
                    <div className="text-yellow-600 bg-yellow-100 inline-block px-2 py-0.5 rounded text-xs mt-1">
                      2 903 so'm/oyiga
                    </div>

                    {/* Tavsif */}
                    <p className="text-sm text-gray-700 mt-2 h-[40px] overflow-hidden">
                      {val.title}
                    </p>

                    {/* Reyting */}
                    <div className="flex items-center mt-1 text-sm text-gray-600">
                      <span className="text-yellow-500">⭐</span>
                      <span className="ml-1">
                        {val.rating} ({val.reviewsQuantity} sharhlar)
                      </span>
                    </div>

                    {/* Tugma */}
                    <button className="w-full rounded-[70px] mt-3 bg-purple-600 text-white py-2  font-medium hover:bg-purple-700 transition">
                      Savatga
                    </button>
                  </div>
                </div>
              </li>
            );
          })
        : "<li>Bo'm Bosh</li>"}
    </ul>
  );
}
