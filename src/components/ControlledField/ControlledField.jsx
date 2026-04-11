import React, { useState } from "react";

const ControlledField = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleControlledField = (e) => {
    e.preventDefault();
    console.log("submitted", email, password);
  };

  const handleEmailOnChange = (e) => {
    setEmail(e.target.value);
  };

  const handlePasswordOnChange = (e) => {
    // setPassword(e.target.value);
    const val = e.target.value;
    setPassword(val);
    if (val.length < 6) {
      setError("Password Must be more than 6 characters");
    } else {
      setError("");
    }
  };

  return (
    <div>
      <h2>This is ControlledField</h2>
      <form onSubmit={handleControlledField}>
        <input
          type="email"
          onChange={handleEmailOnChange}
          value={email}
          name="email"
          placeholder="Email"
          required
        />
        <br />
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handlePasswordOnChange}
          value={password}
          required
        />
        <p style={{ color: "red" }}>
          <small>{error}</small>
        </p>
        <br />
        <input type="submit" value="Submit" />
      </form>
    </div>
  );
};

export default ControlledField;
