import axios from "axios";

async function getTimeZone() {
  const apiKey = "f7447229b6a04cad93480306954e423a";
  try {
    const response = await axios.get(`https://api.ipgeolocation.io/v2/timezone?apiKey=${apiKey}`);
    const responseData = response.data;
    const timeZone = responseData.time_zone.name;
    const currentWeek = responseData.time_zone.week;
    const currentMonth = responseData.time_zone.month;
    const currentYear = responseData.time_zone.year;

    return [timeZone, currentWeek, currentMonth, currentYear]
  } catch (error) {
    console.error("Failed to get timezone:", error);
    return null;
  }
}

export default getTimeZone;
