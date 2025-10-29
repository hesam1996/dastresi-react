// import React, { useState, useEffect } from "react";

type Props = {
  title: string;
  image: string;
  offPrice: string;
  amazingPrice: string;
  price: string;
};

export const VerticalProductCard = ({
  title,
  image,
  offPrice,
  amazingPrice,
  price,
}: Props) => {
  return (
    <div className="bg-white p-4 br-30px">
      <img src={image} className="w-100" />

      <p className="mt-4 minHeight60px lineHeight30px">{title}</p>

      <div className="d-flex justify-content-between align-items-center mt-5">
        <del className="text-muted fs-6">{price}</del>
        <span className="text-secondary fs-6">{offPrice} تومان تخفیف</span>
      </div>

      <div className="text-start mt-3">
        <span className="text-primary fs-5 ms-2 fw-bold">{amazingPrice}</span>
        <span>تومان</span>
      </div>
    </div>
  );
};
