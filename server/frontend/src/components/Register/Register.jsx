import React, { useState } from 'react';
import "./Register.css";
import Header from '../Header/Header';

const Register = () => {
  const [userName, setUserName] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const register_url = window.location.origin + "/djangoapp/register";
  const register = async (e) => {
    e.preventDefault();
    const res = await fetch(register_url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userName, firstName, lastName, email, password })
    });
    const json = await res.json();
    if (json.status === "Authenticated") {
      sessionStorage.setItem('username', json.userName);
      window.location.href = window.location.origin;
    } else if (json.status === "Already Registered") {
      alert("Already Registered");
    }
  };
  return (
    <div>
      <Header />
      <div className="register_container">
        <div className="register_form">
          <h1>Register</h1>
          <form onSubmit={register}>
            <label>Username</label>
            <input type="text" name="username" className="input_field" placeholder="Username" onChange={(e) => setUserName(e.target.value)} required />
            <label>First Name</label>
            <input type="text" name="firstname" className="input_field" placeholder="First Name" onChange={(e) => setFirstName(e.target.value)} required />
            <label>Last Name</label>
            <input type="text" name="lastname" className="input_field" placeholder="Last Name" onChange={(e) => setLastName(e.target.value)} required />
            <label>Email</label>
            <input type="email" name="email" className="input_field" placeholder="Email" onChange={(e) => setEmail(e.target.value)} required />
            <label>Password</label>
            <input type="password" name="password" className="input_field" placeholder="Password" onChange={(e) => setPassword(e.target.value)} required />
            <input className="registerbtn" type="submit" value="Register" />
          </form>
        </div>
      </div>
    </div>
  );
};
export default Register;
