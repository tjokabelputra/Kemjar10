import React, { useState } from "react";
import NavbarDef from "../component/navbarDef";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../action/userAction";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
  e.preventDefault();
  setIsLoading(true);

  try {
    const data = await login(email, password)

    const fullName = data.user.full_name
    const token = data.user.token

    localStorage.setItem("full_name", fullName)
    localStorage.setItem("token", token)

    navigate("/citizen/dashboard")

    } 
    catch (err) {
      setMessage({ text: err.message, type: "error" })
    } 
    finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="bg-oceanblue min-h-screen flex flex-col">
      <NavbarDef />

      <div className="flex flex-col items-center justify-center flex-grow">
        <main className="w-[540px] px-12 py-8 bg-white flex flex-col gap-8 rounded-[16px]">
          <h1 className="text-teal text-[32px] font-bold text-center">
            👑 Welcome Citizens of Sunda Empire 👑
          </h1>

          {message && (
            <p className="text-red-600 font-semibold text-center">
              {message.text}
            </p>
          )}

          <form className="flex flex-col gap-6" onSubmit={handleLogin}>
            <div className="flex flex-col gap-2">
              <label className="text-black font-medium">Email</label>
              <input
                type="text"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-12 border border-black rounded-[8px] px-4 py-2"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-black font-medium">Password</label>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-12 border border-black rounded-[8px] px-4 py-2"
                required
              />
            </div>

            <div className="flex flex-col gap-4">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 bg-teal text-white text-[24px] font-bold rounded-[8px] cursor-pointer
                flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <svg
                      className="w-5 h-5 animate-spin text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                      ></path>
                    </svg>
                    <span>Logging in</span>
                  </>
                ) : (
                  "Login"
                )}
              </button>

              <p className="text-[16px] font-bold text-center">
                Don’t Have an Account Yet?{" "}
                <Link
                  to="/citizen/signup"
                  className="text-blue-600 cursor-pointer"
                >
                  Click Here
                </Link>
              </p>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}

export default Login;
