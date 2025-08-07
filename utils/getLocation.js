// utils/getLocation.js
import axios from "axios";

async function getLocation() {
  try {
    const response = await axios.get(
      "https://api.ipbase.com/v2/info?apikey=ipb_live_PJe9funXbx4sJiwDRu22wuZQr8M8lHndbAkluruy"
    );
    const iplocation = response.data.data;
    const cityName = iplocation.location.city.name;
    const zipCode = iplocation.location.region.alpha2;

    return [zipCode, cityName];
  } catch (err) {
    console.error(err);
    return [null, null];
  }
}

export default getLocation;
