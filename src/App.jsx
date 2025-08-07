import { useContext, useEffect, useState } from "react";
import ClockContext from "../contexts/ClockContext";
import ClockMain from "../components/ClockMain";
import ClockBottom from "../components/ClockBottom";

function App() {  
  const { screenWidth, clockData, isLoading } = useContext(ClockContext);
  const [theme, setTheme] = useState(clockData.period === "PM" ? "dark" : "light");
  const [isMore, setIsMore] = useState(false) 

  const scrollToBottom = () => {
      window.scrollTo({
          top: document.body.scrollHeight,
          behavior: "smooth"
      })
  }

  const scrollToTop = () => {
    window.scrollTo({
      bottom: document.body.scrollHeight,
      behavior: "smooth"
    })
  }

  useEffect(() => {
    setTheme(clockData.period === "PM" ? "dark" : "light");

    document.documentElement.setAttribute("data-theme", theme)
  }, [clockData, theme])

  useEffect(() => {
    isMore ? scrollToBottom() : scrollToTop()
  }, [isMore])

  if (isLoading) {
        return (
            <div className="clock-app h-auto flex flex-col overflow-x-hidden">
              <div className="loader-alert">
                  <div className="loader-inner w-full flex flex-col items-center">
                      <h2 className="text-white bg-black font-[800] text-[2rem] mt-[30px] inline-block px-5 py-3">Loading</h2>
                  </div>
              </div>

              <div className={`background ${clockData.period === "PM" ? "night" : "morning"} bg-cover bg-center bg-no-repeat`} style={{backgroundImage: `url(/assets/${screenWidth}/bg-image-${clockData.period === "PM" ? "nighttime" : "daytime"}.jpg)`}}></div>
            </div>
        )
  }
  
  return (
    <div className="clock-app h-auto flex flex-col overflow-y-hidden overflow-x-hidden">
      <ClockMain isMore={isMore} setIsMore={setIsMore} />

      <ClockBottom isMore={isMore}/>
      <div className={`background ${clockData.period === "PM" ? "night" : "morning"} bg-cover bg-center bg-no-repeat`} style={{backgroundImage: `url(/assets/${screenWidth}/bg-image-${clockData.period === "PM" ? "nighttime" : "daytime"}.jpg)`}}></div>
    </div>
  )
}

export default App;