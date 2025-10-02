import React from "react";

const Tariff = ({ tariff, big, highlight }) => {
  const discount = Math.round(
    ((tariff.full_price - tariff.price) / tariff.full_price) * 100
  );

  return (
    <div
      className={`relative rounded-xl p-6 text-center shadow-md transition transform hover:scale-105 cursor-pointer
        ${big ? "text-2xl py-10" : "text-base"}
        ${highlight ? " text-black ring-2 ring-[#FDB056]" : "bg-[#2F3637] text-white"}
      `}
    >
      {discount > 0 && (
        <span className="absolute top-0 left-5 bg-[#FD5656] text-white text-xs font-bold px-2 py-1 rounded-b">
          -{discount}%
        </span>
      )}

      <h3 className="font-bold mb-2">{tariff.period}</h3>
      <p className="text-yellow-300 font-extrabold mb-1">{tariff.price} ₽</p>
      <p className="line-through text-gray-400 mb-3">{tariff.full_price} ₽</p>
      <p className="text-sm text-gray-300">{tariff.text}</p>
    </div>
  );
};

export default Tariff;
