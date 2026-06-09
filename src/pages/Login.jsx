import { useState } from "react";

function Login() {

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const login = () => {

    const user =
      JSON.parse(
        localStorage.getItem("user")
      );

    if (
      user?.email === email &&
      user?.password === password
    ) {

      localStorage.setItem(
        "loggedIn",
        true
      );

      alert(
        "Login Successful"
      );

      window.location.href = "/";
    } else {

      alert(
        "Invalid Credentials"
      );

    }
  };

  return (
    <div className="auth">

      <h1>Login</h1>

      <input
        type="email"
        placeholder="Email"
        onChange={(e) =>
          setEmail(e.target.value)
        }
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) =>
          setPassword(e.target.value)
        }
      />

      <button onClick={login}>
        Login
      </button>

    </div>
  );
}

export default Login;