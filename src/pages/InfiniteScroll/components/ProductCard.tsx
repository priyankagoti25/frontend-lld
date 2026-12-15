import React from "react";
export interface ProductItem {
  id: number;
  title: string;
  price: number;
  discountPercentage: number;
  rating: number;
  thumbnail: string;
  brand: string;
}
const ProductCard = ({ product }: { product: ProductItem }) => {
  const { title, brand, price, discountPercentage, rating, thumbnail } =
    product;
  return (
    <div className="rounded-md w-auto h-94 flex flex-col border border-neutral-100">
      <div className="h-60 w-full rounded-t-md bg-neutral-50">
        <img className="w-full h-full object-cover" src={thumbnail} />
      </div>
      <div className="px-4 py-2">
        <p className="font-bold">{brand}</p>
        <p>{title}</p>
        <p>
          <span className="text-2xl text-amber-500">★</span>{" "}
          <span>{rating}</span>
        </p>
        <div className="flex items-center gap-2">
          <p className="text-red-600">-{discountPercentage}%</p>
          <p>${price}</p>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
