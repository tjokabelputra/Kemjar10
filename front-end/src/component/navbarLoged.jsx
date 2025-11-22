import logo from '../assets/sunda.png'
import { useNavigate } from "react-router-dom"

function navbarLoged({ page }){
    const navigate = useNavigate()

    const handleDashboard = () => {
      navigate("/citizen/dashboard")
    }

    const handleDetail = () => {
      navigate("/citizen/detail")
    }

    const handleLogOut = () => {
      localStorage.removeItem("full_name")
      localStorage.removeItem("token")
      navigate("/citizen/login")
    }

    return (
    <nav className="h-18 bg-teal px-16 w-full flex flex-row justify-between items-center">
      <div className="gap-4 flex flex-row items-center">
        <img src={logo} alt="Logo" className="h-16 w-18" />
        <p className="text-white font-bold text-[32px] leading-none">SE.GOV</p>
      </div>

      <div className="gap-8 flex flex-row items-center">
        <p className={`${page === "dashboard" ? "text-gold" : "text-white"} text-[24px] font-bold cursor-pointer`} onClick={() => handleDashboard()}>
          Dashboard
        </p>
        <p className="text-white text-[24px] font-bold cursor-pointer">
          Redeem Aid
        </p>
        <p className={`${page === "detail" ? "text-gold" : "text-white"} text-[24px] font-bold cursor-pointer`} onClick={() => handleDetail()}>
          Check Detail
        </p>
        <button className="w-40 h-12 bg-red text-white text-[24px] font-bold rounded-[8px] cursor-pointer
              flex items-center justify-center" onClick={() => handleLogOut()}>
              Log Out
            </button>
      </div>
    </nav>
  )
}

export default navbarLoged