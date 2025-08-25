// src/components/CartIcon.js
"use client";

import { useSelector } from "react-redux";

const CartIcon = () => {
  const total = useSelector((state) => state.cart.totalQuantity);

  return (
    <div className="relative">
      <span>🛒</span>
      <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full px-1 text-xs">
        {total}
      </span>
    </div>
  );
};

export default CartIcon;
