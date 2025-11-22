import NavbarDef from '../component/navbarDef'
import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"

function Login() {
  const navigate = useNavigate()

  const handleLogin = () => {
    navigate("/citizen/dashboard")
  }

  return (
    <div className="bg-oceanblue min-h-screen flex flex-col">
      <NavbarDef/>

      <div className="flex flex-col items-center justify-center flex-grow">
        <main className="w-[540px] px-12 py-8 bg-white flex flex-col gap-8 rounded-[16px]">
          <h1 className="text-teal text-[32px] font-bold text-center">
            👑 Welcome Citizens of Sunda Empire 👑
          </h1>

          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-black font-medium">Email</label>
              <input
                type="email"
                placeholder="Email"
                className="w-full h-12 border border-black rounded-[8px] px-4 py-2"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-black font-medium">Password</label>
              <input
                type="password"
                placeholder="Password"
                className="w-full h-12 border border-black rounded-[8px] px-4 py-2"
              />
            </div>
          </div>

          <div className='flex flex-col gap-4'>
            <button className="w-full h-12 bg-teal text-white text-[24px] font-bold rounded-[8px] cursor-pointer
              flex items-center justify-center" onClick={() => handleLogin()}>
              Login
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
        </main>
      </div>
    </div>
  )
}

export default Login
