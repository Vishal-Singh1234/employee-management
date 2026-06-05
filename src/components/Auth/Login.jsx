import { useState } from "react";

const Login = ({ handleLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const submitHandler = (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^@]+@[^@]+$/; // exactly one '@', non-empty parts
    if (!emailPattern.test(trimmedEmail)) {
      alert("Invalid email format");
      return;
    }
    handleLogin(trimmedEmail, password);
    console.log("email is", trimmedEmail);
    console.log("password is", password);
    setEmail("");
    setPassword("");
  };
  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <div className="border-2 rounded-xl border-emerald-600 p-20">
        <form
          action=""
          onSubmit={(e) => {
            submitHandler(e);
          }}
          className="flex flex-col items-center justify-center"
        >
          <input
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            className="border-2 text-black outline-none bg-transparent placeholder:text-black  text-xl py-3 px-5 border-emerald-600 rounded-full"
            type="email"
            placeholder="enter your email"
            required
          />
          <input
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            className="border-2 text-black outline-none bg-transparent placeholder:text-black  text-xl py-3 px-5 mt-3 border-emerald-600 rounded-full"
            type="password"
            name=""
            id=""
            placeholder="enter password"
            required
          />
          <button className="border-2 mt-5 text-black outline-none border-none   text-xl py-3 px-5 bg-emerald-600 rounded-full hover:bg-amber-600">
            Log in
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
