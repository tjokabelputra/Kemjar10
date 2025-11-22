import NavbarDef from "../component/navbarDef"
import { Link } from "react-router-dom"

function Signup(){
    return (
    <div className="bg-oceanblue min-h-screen flex flex-col">
      <NavbarDef/>

      <div className="flex flex-col items-center justify-center flex-grow">
        <main className="w-[540px] my-16 px-12 py-8 bg-white flex flex-col gap-8 rounded-[16px]">
            <div className="flex flex-col gap-4">
                <h1 className="text-teal text-[32px] font-bold text-center">
                    👑 Welcome Citizens of Sunda Empire 👑
                </h1>
                <p className="text-black text-[16px] ">Please input your information  based on the issued government ID card except for  phone number, email, and password</p>
            </div>

            <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                    <label className="text-black font-medium">Full Name</label>
                    <input
                        type="name"
                        placeholder="Full Name"
                        className="w-full h-12 border border-black rounded-[8px] px-4 py-2"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-black font-medium">Citizen ID</label>
                    <input
                        type="text"
                        placeholder="SD-TRXX-XXXXXXXXXX"
                        className="w-full h-12 border border-black rounded-[8px] px-4 py-2"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-black font-medium">Birth Date</label>
                    <input
                        type="Text"
                        placeholder="1 January 1970"
                        className="w-full h-12 border border-black rounded-[8px] px-4 py-2"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-black font-medium">Home Address</label>
                    <input
                        type="Text"
                        placeholder="Home Address"
                        className="w-full h-12 border border-black rounded-[8px] px-4 py-2"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-black font-medium">Phone Number</label>
                    <input
                        type="Text"
                        placeholder="08XXXXXXXXXX"
                        className="w-full h-12 border border-black rounded-[8px] px-4 py-2"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-black font-medium">Email</label>
                    <input
                        type="Email"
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
                flex items-center justify-center">
                Sign Up
                </button>

                <p className="text-[16px] font-bold text-center">
                Already Have an Account Yet?{" "}
                <Link
                    to="/citizen/login"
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

export default Signup