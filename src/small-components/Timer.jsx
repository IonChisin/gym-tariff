import React, { useState, useEffect } from 'react'

const Timer = ({ timerTarif }) => {

  const [timer, setTimer] = useState(timerTarif);

  useEffect(() => {
    if (timer <= 0) return;

    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  const minutes = Math.floor(timer / 60);
  const seconds = timer % 60;

  let textColor = "text-yellow-500"
  let star = "./Star 3.png"
  if (timer <= 120 && timer > 0) {
    textColor = "text-[#FF4E4E] animate-pulse";
    star = "./StarRed.png";
  } else if (
    timer === 0) {
    textColor = "text-gray-100";
    star = "./StarWhite.png";
  }
  
return (
  <div
    className={`flex items-center text-xl font-bold gap-[3px] ${textColor}`}
  >
    <img src={star} alt="star"
      className="w-2 h-2" />
    {minutes}:{String(seconds).padStart(2, "0")}
    <img src={star} alt="star"
      className="w-2 h-2" />
  </div>
)
}

export default Timer
