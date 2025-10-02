import React from "react";
import Timer from "../small-components/Timer";

const Header = () => {


  return (
    <header className="fixed w-full flex flex-col items-center bg-[#1D5B43] p-1">
      <p className="text-gray-100">Успейте открыть пробную неделю</p>
      <div className=" text-white">
        <Timer timerTarif={60 * 16} />
      </div>
    </header>
  );
};

export default Header;
