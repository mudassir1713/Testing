import React from "react";
import { useNavigate } from "react-router-dom";

// 1. Main Component (Default Export)
const GenInfo = () => {
  const data = [
    {
      src: "/GenInfo/free-shipping.png",
      title: "Free Shipping",
      text: "On all orders",
    },
    {
      src: "/GenInfo/coins.png",
      title: "Payment Options",
      text: "COD, cards, mobile payments",
    },
    {
      src: "/GenInfo/product-return.png",
      title: "Free Returns",
      text: "Refunds within 7 days",
    },
    {
      src: "/GenInfo/support.png",
      title: "24/7 Support",
      text: "Always here to help",
    },
  ];

  return (
    <div className="flex justify-center items-center my-20">
      <ul className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 w-full max-w-screen-lg">
        {data.map((elem, id) => (
          <li className="flex flex-col items-center bg-white p-4" key={id}>
            <div className="flex-shrink-0 mb-2">
              <img
                src={elem.src}
                alt={elem.title}
                className="h-16 w-16 rounded-full bg-slate-200"
              />
            </div>
            <div className="text-center">
              <p className="text-sm uppercase font-semibold">{elem.title}</p>
              <p className="text-xs text-gray-500">{elem.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default GenInfo;

// 2. Brands Component
export const Brands = () => {
  const navigate = useNavigate();

  const data = [
    { src: "/GenInfo/adidas.jpg", name: "Adidas", to: "/search/adidas" },
    { src: "/GenInfo/nike.png", name: "Nike", to: "/search/nike" },
    { src: "/GenInfo/skechers.jpg", name: "Skechers", to: "/search/skechers" },
    { src: "/GenInfo/puma.jpg", name: "Puma", to: "/search/puma" },
  ];

  return (
    <div className="flex flex-col items-center my-16 w-full">
      <p className="font-bold mb-6 text-xl">Top Brands</p>
      <div className="flex flex-wrap justify-center">
        {data.map((elem, id) => (
          <div
            key={id}
            className="relative w-[340px] h-[340px] mx-2 mb-6 group cursor-pointer"
          >
            <div className="absolute w-full flex justify-center items-center top-4">
              <p className="logo font-semibold z-50 text-gray-800 group-hover:text-white transition-colors">
                {elem.name}
              </p>
            </div>
            <img
              src={elem.src}
              alt={elem.name}
              className="w-full h-full object-cover"
            />
            <button
              onClick={() => navigate(elem.to)}
              className="absolute inset-0 flex items-center justify-center
                         bg-gray-800 text-white opacity-0 group-hover:opacity-80 transition-opacity duration-200"
            >
              Explore →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// 3. BestSellers Component
export const BestSellers = () => {
  const navigate = useNavigate();

  // Yahan data array initialize kar diya hai
  const data = [
    { src: "/GenInfo/bestseller1.jpg", name: "Classic Sneakers", to: "/product/1" },
    { src: "/GenInfo/bestseller2.jpg", name: "Running Shoes", to: "/product/2" },
    { src: "/GenInfo/bestseller3.jpg", name: "Casual Loafers", to: "/product/3" },
    { src: "/GenInfo/bestseller4.jpg", name: "Sport Edition", to: "/product/4" },
  ];

  return (
    <div className="flex flex-col items-center my-16 w-full">
      <p className="font-bold mb-6 text-xl">Best Sellers</p>
      <div className="flex flex-wrap justify-center">
        {data.map((elem, id) => (
          <div
            key={id}
            className="relative w-[340px] h-[340px] mx-2 mb-6 group cursor-pointer"
          >
            <div className="absolute w-full flex justify-center items-center top-4">
              <p className="logo font-semibold z-50 text-gray-800 group-hover:text-white transition-colors">
                {elem.name}
              </p>
            </div>
            <img
              src={elem.src}
              alt={elem.name}
              className="w-full h-full object-cover"
            />
            <button
              onClick={() => navigate(elem.to)}
              className="absolute inset-0 flex items-center justify-center
                         bg-gray-800 text-white opacity-0 group-hover:opacity-80 transition-opacity duration-200"
            >
              Explore →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};