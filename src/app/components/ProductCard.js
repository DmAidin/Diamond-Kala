// src/components/ProductCard.js
"use client";

import { useDispatch } from "react-redux";
import { addToCart } from "@/redux/cartSlice";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  return (
    <div className="p-4 shadow bg-white rounded">
      <img src={product.image} className="w-full h-40 object-cover" />
      <h2 className="text-lg">{product.title}</h2>
      <p>{product.price} تومان</p>
      <button
        className="bg-blue-500 text-white px-3 py-1 rounded mt-2"
        onClick={() => dispatch(addToCart(product))}
      >
        افزودن به سبد
      </button>
    </div>
  );
};

export default ProductCard;
