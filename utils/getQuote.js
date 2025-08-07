import axios from "axios";

async function getQuote() {
    try {
        const response = await axios.get("https://api.api-ninjas.com/v1/quotes", {
            headers: {
                "X-Api-Key": "3JYyIFvXH/trX/Rjt+52aQ==2GzE1k3O7V4b69ku"
            }
        });
        const responseData = response.data;
        const quote = responseData[0];
        
        return quote
    }
    catch (error) {
        return {error: `Unable to get Quote ! | Error: ${error.message}`}
    }
}

export default getQuote;