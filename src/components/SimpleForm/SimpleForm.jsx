import React from "react";

const SimpleForm = () => {
      const handleSubmit = (e) => {
    // console.log(e);
    e.preventDefault();
    console.log(e.target.name.value)
  };
  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Your name" />
        <br />
        <input type="submit" value="submit" />
      </form>
    </div>
  );
};

export default SimpleForm;
