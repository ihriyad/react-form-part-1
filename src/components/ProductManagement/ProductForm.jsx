import React, { useState } from "react";

const ProductForm = ({ handleAddProducts }) => {
  const [error, setError] = useState("");
  const handleProduct = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const price = parseInt(e.target.price.value);
    const quantity = parseInt(e.target.quantity.value);

    if (name.length === 0) {
      setError("Please add name");
      return;
    } else if (price < 8) {
      setError("Price Must be more than 8 characters");
      return;
    } else if (quantity > 9) {
      setError("Max quantity reached, select less than 10");
      return;
    } else {
      setError("");
    }

    const newProduct = {
      name,
      price,
      quantity,
    };
    // console.log(newProduct);

    handleAddProducts(newProduct);
  };

  return (
    <div>
      <form onSubmit={handleProduct}>
        <input
          type="text"
          name="name"
          placeholder="product name"
          id=""
          required
        />
        <br />
        <input
          type="text"
          name="price"
          placeholder="product price"
          id=""
          required
        />
        <br />
        <input
          type="text"
          name="quantity"
          placeholder="product quantity"
          id=""
          required
        />
        <br />
        <input type="submit" value="Submit" />
      </form>
      <p style={{ color: "red" }}>
        <small>{error}</small>
      </p>
    </div>
  );
};

export default ProductForm;
