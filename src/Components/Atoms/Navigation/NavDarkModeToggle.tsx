import { useState, useEffect } from "react";
import moonSvg from "../../../assets/moon.svg";
import sunSvg from "../../../assets/sun.svg";

const ToogleIconRoundButton = () => {
  const lightImg = sunSvg;
  const darkImg = moonSvg;

  const [dark, setDark] = useState(() => {
    const stored = localStorage.getItem("theme");
    if (stored) return stored === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <button
      onClick={() => setDark((prev) => !prev)}
      className="h-12 w-12 btn-base btn-colors"
    >
      <img
        src={dark ? lightImg : darkImg}
        alt={dark ? "Light Mode" : "Dark Mode"}
      />
    </button>
  );
};

export default ToogleIconRoundButton;
