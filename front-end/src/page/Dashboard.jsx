import NavbarLoged from "../component/navbarLoged"

function Dashboard() {
    return (
        <div className="bg-oceanblue min-h-screen flex flex-col">
            <NavbarLoged
                page="dashboard" />

            <main className="flex flex-col items-center justify-center flex-grow p-8">
                
                <h1 className="text-white text-[40px] font-bold text-center mb-4">
                    👑 Hello Citizens of Sunda Empire 👑
                </h1>

                <div className="w-full max-w-[800px] bg-white rounded-[16px] p-8">
                    <p className="text-black text-[32px] font-bold text-center mb-4">
                        Hello Citizen User, Since you are a registered citizen of Sunda Empire, you are eligible to earn help from King Rangga Sasana
                    </p>

                    <div className="flex flex-col gap-2">
                        <p className="text-black text-[24px] font-bold text-center">
                            To check your citizenship detail and redeem your monthly aid, please use this code at the form:
                        </p>

                        <p className="text-teal text-[24px] break-all text-center">
                            eyJhbGciOiJub25lIn0.eyJuYW1lIjoiTXVoYW1tYWRSaXpraVNldGlhd2FuIiwicGFzc3dvcmQiOiJBc3UgQW5qaW5nIn0.
                        </p>
                    </div>
                </div>
            </main>
        </div>
    )
}

export default Dashboard
