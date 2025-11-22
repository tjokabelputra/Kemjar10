import React, { useState } from "react";
import NavbarLoged from "../component/navbarLoged";
import { extractDetail } from "../action/detailAction";

function InfoDetail() {
  const [code, setCode] = useState("");
  const [citizen, setCitizen] = useState(null);
  const [message, setMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleCheckDetail = async () => {
    setIsLoading(true);
    setCitizen(null);
    setMessage(null);

    try {
      const data = await extractDetail(code);
      setCitizen(data.result);
    } catch (err) {
      setMessage(err.message);
    } finally {
      setIsLoading(false);
    }
  };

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
              className="w-full h-30 border border-black rounded-[8px] px-4 py-2 text-start resize-none"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
          </div>

          <button
            className="w-full h-12 bg-teal text-white text-[24px] font-bold rounded-[8px] cursor-pointer flex items-center justify-center"
            onClick={handleCheckDetail}
            disabled={isLoading}
          >
            {isLoading ? "Checking..." : "Check Detail"}
          </button>

          {message && (
            <p className="text-red-600 text-center font-bold mt-2">{message}</p>
          )}
        </div>

        <div className="w-135 p-6 flex flex-col bg-white rounded-[16px] gap-6">
          <p className="text-black text-[32px] font-bold">Citizenship Detail</p>

          {citizen ? (
            <div className="flex flex-col gap-4">
              <Detail label="Full Name" value={citizen.full_name} />
              <Detail label="Citizen ID" value={citizen.citizen_id} />
              <Detail label="Birth Date" value={new Date(citizen.birth_date).toDateString()} />
              <Detail label="Home Address" value={citizen.home_address} />
              <Detail label="Phone Number" value={citizen.phone_number} />
            </div>
          ) : (
            <p className="text-black text-[16px]">No data yet.</p>
          )}
        </div>
      </main>
    </div>
  );
}

function Detail({ label, value }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-[16px] text-black font-bold">{label}</p>
      <p className="text-black text-[16px]">{value}</p>
    </div>
  );
}

export default InfoDetail;
