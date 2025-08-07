import { useEffect, useState } from "react";
import getTime from "../utils/getTime";
import getLocation from "../utils/getLocation";
import getTimeZone from "../utils/getTimeZone";
import getQuote from "../utils/getQuote";
import ClockContext from "./ClockContext"

function ClockProvider({children}) {
  const [screenWidth, setScreenWidth] = useState("desktop");
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null);
  const [clockData, setClockData] = useState({
    greet: "",
    currentTime: "",
    period: "",
    region: "",
    zip_code: "",
    country_name: "",
    quote: "",
    week: "",
    month: "",
    year: ""
  });

  useEffect(() => {
    async function fetchData() {
      try {
        const [greet, period, currentTime] = getTime();
        const [zipCode, cityName] = await getLocation();
        const [timeZone, currentWeek, currentMonth, currentYear] = await getTimeZone();
        const quote = await getQuote();

        setClockData({
          greet,
          period,
          currentTime,
          region: timeZone || "unavailable",
          zip_code: zipCode || "",
          country_name: cityName || "",
          quote: quote,
          week: currentWeek,
          month: currentMonth,
          year: currentYear
        });

        setIsLoading(false)
      } catch (err) {
        setError(err.message || "Failed to fetch clock data");
      }
    }

    fetchData();
  }, []);

  useEffect(() => {
      const handleResize = () => {
        if (window.innerWidth > 950) {
          setScreenWidth("desktop")
        } else if (window.innerWidth > 780) {
          setScreenWidth("tablet") 
        } else {
          setScreenWidth("mobile")
        }
      }

      document.addEventListener("resize", handleResize);
      return (() => document.removeEventListener("resize", handleResize))
  }, [clockData])

  return (
    <ClockContext.Provider value={{clockData, error, isLoading, screenWidth}}>
        {children}
    </ClockContext.Provider>
  )
}

export default ClockProvider;
