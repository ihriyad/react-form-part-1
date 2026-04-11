import React from "react";
import ProductRow from "./ProductRow";

const ProductTable = ({ products }) => {
  return (
    <div>
      <table>
        <thead>
          <tr>
            <th>No.</th>
            <th>Name</th>
            <th>Price</th>
            <th>Quantity</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product, index) => (
            <ProductRow
              product={product}
              index={index}
              key={index}
            ></ProductRow>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;
