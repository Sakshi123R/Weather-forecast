import axios from "axios";

const API_KEY = process.env.REACT_APP_OWM_API_KEY;
const BASE_URL = "https://api.openweathermap.org/data/2.5";

if (!API_KEY) {
  // We don't throw — we will handle missing key at runtime,
  // but warn in console for developer.
  console.warn("REACT_APP_OWM_API_KEY not found in environment variables.");
}

/**
 * Fetch current weather by city name.
 * Throws an Error with a readable message on failure.
 */
export async function fetchCurrentWeatherByCity(city) {
  if (!API_KEY) {
    throw new Error("API key missing. Set REACT_APP_OWM_API_KEY in .env.local");
  }

  try {
    const resp = await axios.get(`${BASE_URL}/weather`, {
      params: {
        q: city,
        appid: API_KEY,
      },
      timeout: 10000,
    });

    // Defensive: check for expected structure
    if (!resp?.data) {
      throw new Error("Unexpected API response (no data).");
    }

    return resp.data;
  } catch (err) {
    // axios error handling
    if (err.response) {
      // API returned a status code outside 2xx
      const code = err.response.status;
      if (code === 404) {
        throw new Error(`Location "${city}" not found.`);
      } else if (code === 401) {
        throw new Error("Invalid API key for weather service.");
      } else {
        throw new Error(err.response.data?.message || "Weather API error.");
      }
    } else if (err.request) {
      throw new Error("Network error. Unable to reach weather API.");
    } else {
      throw new Error(err.message || "Unknown error fetching weather.");
    }
  }
}
