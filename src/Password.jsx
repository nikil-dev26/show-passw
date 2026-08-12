import { useState } from "react";
import "./password.css";

function Password() {
  const [show, setShow] = useState(false);

  return (
    <div className="page">
      <div className="box">
        <h1>Show/Hide Password</h1>

        <input
          type={show ? "text" : "password"}
          placeholder="Enter password here"
        />

        <button onClick={() => setShow(!show)}>
          {show ? "Hide" : "Show"}
        </button>
      </div>
    </div>
  );
}

export default Password;