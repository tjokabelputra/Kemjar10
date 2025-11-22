import logo from '../assets/sunda.png'

function NavbarDef(){
    return (
    <nav className="h-18 bg-teal px-16 w-full flex flex-row justify-between items-center">
      <div className="gap-4 flex flex-row items-center">
        <img src={logo} alt="Logo" className="h-16 w-18" />
        <p className="text-white font-bold text-[32px] leading-none">SE.GOV</p>
      </div>

      <div className="gap-8 flex flex-row items-center">
        <p className="text-white text-[24px] font-bold cursor-pointer">
          About Us
        </p>
        <p className="text-gold text-[24px] font-bold cursor-pointer">
          Citizen Portal
        </p>
      </div>
    </nav>
  )
}

export default NavbarDef