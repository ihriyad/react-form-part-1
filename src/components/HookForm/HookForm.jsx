import React from "react";
import useInput from "../../Hooks/useInput";
const HookForm = () => {
  const [name, handleNameOnChange] = useInput("");
  const [email, handleEmailOnChange] = useInput("");
  const [password, handlePasswordOnChange] = useInput("");
  const handleControlledField = (e) => {
    e.preventDefault();
    console.log("submit success", name, email, password);
  };
  return (
    <div>
      <h3>This is HookForm</h3>
      <form onSubmit={handleControlledField}>
        <input
          type="text"
          value={name}
          onChange={handleNameOnChange}
          name="name"
          placeholder="Your Name"
          id=""
        />
        <br />
        <input type="email" 
        onChange={handleEmailOnChange}
        value={email}
        name="email" placeholder="your email" id="" />
        <br />
        <input type="password"
        value={password}
        onChange={handlePasswordOnChange}
        name="password" placeholder="password" id="" />
        <br />
        <input type="submit" value="Submit" />
      </form>
    </div>
  );
};

export default HookForm;
