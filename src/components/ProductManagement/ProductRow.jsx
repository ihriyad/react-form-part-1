import React from "react";

const ProductRow = ({product, index}) => {
    const {name, price, quantity} = product;
  return (
    <tr key={index}>
      <td>{index + 1}</td>
      <td>{name}</td>
      <td>{price}</td>
      <td>{quantity}</td>
    </tr>
  );
};

export default ProductRow;
