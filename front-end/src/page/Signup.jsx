import React, { useState } from "react";
import NavbarDef from "../component/navbarDef";
import { Link, useNavigate } from "react-router-dom";
import { signup } from "../action/userAction";

function Signup() {
  const [fullName, setFullName] = useState("")
  const [citizenId, setCitizenId] = useState("")
  const [birthDate, setBirthDate] = useState("")
  const [homeAddress, setHomeAddress] = useState("")
  const [phoneNumber, setPhoneNumber] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState(null)

  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setIsLoading(true)

    try {
      const data = await signup(
        fullName,
        citizenId,
        birthDate,
        homeAddress,
        phoneNumber,
        email,
        password
      );

      navigate("/citizen/login")
    } 
    catch (err) {
      setMessage({ text: err.message, type: "error" })
    } 
    finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="bg-oceanblue min-h-screen flex flex-col">
      <NavbarDef />

      <div className="flex flex-col items-center justify-center flex-grow">
        <main className="w-[540px] my-16 px-12 py-8 bg-white flex flex-col gap-8 rounded-[16px]">
          <div className="flex flex-col gap-4">
            <h1 className="text-teal text-[32px] font-bold text-center">
              👑 Welcome Citizens of Sunda Empire 👑
            </h1>
            <p className="text-black text-[16px]">
              Please input your information based on the issued government ID card except for phone number, email, and password
            </p>
          </div>

          {message && (
            <p className="text-red-600 font-semibold text-center">
              {message.text}
            </p>
          )}

          <form className="flex flex-col gap-6" onSubmit={handleSignup}>
            <div className="flex flex-col gap-2">
              <label className="text-black font-medium">Full Name</label>
              <input
                type="text"
                placeholder="Full Name"
                className="w-full h-12 border border-black rounded-[8px] px-4 py-2"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-black font-medium">Citizen ID</label>
              <input
                type="text"
                placeholder="SD-TRXX-XXXXXXXXXX"
                className="w-full h-12 border border-black rounded-[8px] px-4 py-2"
                value={citizenId}
                onChange={(e) => setCitizenId(e.target.value)}
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-black font-medium">Birth Date</label>
              <input
                type="text"
                placeholder="1 January 1970"
                className="w-full h-12 border border-black rounded-[8px] px-4 py-2"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-black font-medium">Home Address</label>
              <input
                type="text"
                placeholder="Home Address"
                className="w-full h-12 border border-black rounded-[8px] px-4 py-2"
                value={homeAddress}
                onChange={(e) => setHomeAddress(e.target.value)}
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-black font-medium">Phone Number</label>
              <input
                type="text"
                placeholder="08XXXXXXXXXX"
                className="w-full h-12 border border-black rounded-[8px] px-4 py-2"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-black font-medium">Email</label>
              <input
                type="email"
                placeholder="Email"
                className="w-full h-12 border border-black rounded-[8px] px-4 py-2"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-black font-medium">Password</label>
              <input
                type="password"
                placeholder="Password"
                className="w-full h-12 border border-black rounded-[8px] px-4 py-2"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="flex flex-col gap-4 mt-4">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 bg-teal text-white text-[24px] font-bold rounded-[8px] cursor-pointer flex items-center justify-center gap-2"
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
                    <span>Creating...</span>
                  </>
                ) : (
                  "Sign Up"
                )}
              </button>

              <p className="text-[16px] font-bold text-center">
                Already Have an Account?{" "}
                <Link to="/citizen/login" className="text-blue-600 cursor-pointer">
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

export default Signup;