import NavbarLoged from '../component/navbarLoged'

function InfoDetail() {
    return (
        <div className="bg-oceanblue min-h-screen flex flex-col">
            <NavbarLoged page="detail" />
                
            <main className="flex flex-grow flex-col items-center justify-center gap-8 px-4">
                <div className="w-135 px-6 py-4 gap-6 bg-white flex flex-col rounded-[16px]">
                    
                    <p className="text-black text-[24px] font-bold">
                        Please input the code you are given after log in to view your citizenship detail
                    </p>

                    <div className="flex flex-col gap-2">
                        <label className="text-black font-medium">Code</label>
                        <textarea
                            placeholder="Code"
                            className="w-full h-20 border border-black rounded-[8px] px-4 py-2 text-start resize-none"
                        />
                    </div>

                    <button
                        className="w-full h-12 bg-teal text-white text-[24px] font-bold rounded-[8px] cursor-pointer flex items-center justify-center"
                    >
                        Check Detail
                    </button>
                </div>

                <div className='w-135 p-6 flex flex-col bg-white rounded-[16px] gap-6'>
                    <p className='text-black text-[32px] font-bold'>Citizenship Detail</p>
                    
                    <div className='flex flex-col gap-4'>
                        <div className='flex flex-col gap-2'>
                            <p className='text-[16px] text-black font-bold'>Full Name</p>
                            <p className='text-black text-[16px]'>-</p>
                        </div>

                        <div className='flex flex-col gap-2'>
                            <p className='text-[16px] text-black font-bold'>Citizen ID</p>
                            <p className='text-black text-[16px]'>-</p>
                        </div>

                        <div className='flex flex-col gap-2'>
                            <p className='text-[16px] text-black font-bold'>Birth Date</p>
                            <p className='text-black text-[16px]'>-</p>
                        </div>

                        <div className='flex flex-col gap-2'>
                            <p className='text-[16px] text-black font-bold'>Home Address</p>
                            <p className='text-black text-[16px]'>-</p>
                        </div>

                        <div className='flex flex-col gap-2'>
                            <p className='text-[16px] text-black font-bold'>Phone Number</p>
                            <p className='text-black text-[16px]'>-</p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}

export default InfoDetail
