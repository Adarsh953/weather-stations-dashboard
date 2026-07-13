const API_KEY = import.meta.env.VITE_API_KEY;

const RESOURCE_ID = "e3f6130b-9a93-456d-b5e1-836692b89884";

const URL =
`https://api.data.gov.in/resource/${RESOURCE_ID}?api-key=${API_KEY}&format=json&limit=100`;

export async function getWeatherStations() {

    const response = await fetch(URL);

    if (!response.ok) {
        throw new Error("Failed to fetch data");
    }

    const data = await response.json();

    return data.records;
}