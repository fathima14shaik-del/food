import { useState } from "react";

function Signup() {

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const signup = () => {

    localStorage.setItem(
      "user",
      JSON.stringify({
        email,
        password,
      })
    );

    alert(
      "Account Created Successfully"
    );

    setEmail("");
    setPassword("");
  };

  return (
    <div className="auth">

      <h1>Signup</h1>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }
      />

      <button onClick={signup}>
        Signup
      </button>

    </div>
  );
}

export default Signup;