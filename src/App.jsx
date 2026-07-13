import "./App.css";
import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Stats from "./components/Stats";
import SearchBar from "./components/SearchBar";
import Filter from "./components/Filter";
import Sort from "./components/Sort";
import WeatherList from "./components/WeatherList";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import ErrorCard from "./components/ErrorCard";

import { getWeatherStations } from "./services/api";

function App() {
  const [stations, setStations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchText, setSearchText] = useState("");
  const [selectedState, setSelectedState] = useState("All States");
  const [sortType, setSortType] = useState("A-Z");

  useEffect(() => {
    async function fetchStations() {
      try {
        const data = await getWeatherStations();

        console.log(data[0]); // Remove this after testing

        setStations(data);
      } catch (err) {
        setError("Failed to fetch weather station data.");
      } finally {
        setLoading(false);
      }
    }

    fetchStations();
  }, []);

  // Search + Filter
  const filteredStations = stations.filter((station) => {
    const stateName = (station.state_ut || "").toLowerCase();

    const matchesSearch = stateName.includes(
      searchText.toLowerCase().trim()
    );

    const matchesState =
      selectedState === "All States" ||
      station.state_ut === selectedState;

    return matchesSearch && matchesState;
  });

  // Sorting
  const sortedStations = [...filteredStations];

  switch (sortType) {
    case "A-Z":
      sortedStations.sort((a, b) =>
        a.state_ut.localeCompare(b.state_ut)
      );
      break;

    case "Z-A":
      sortedStations.sort((a, b) =>
        b.state_ut.localeCompare(a.state_ut)
      );
      break;

    case "Highest AWS":
      sortedStations.sort(
        (a, b) =>
          Number(b.automatic_weather_station__aws_) -
          Number(a.automatic_weather_station__aws_)
      );
      break;

    case "Lowest AWS":
      sortedStations.sort(
        (a, b) =>
          Number(a.automatic_weather_station__aws_) -
          Number(b.automatic_weather_station__aws_)
      );
      break;

    default:
      break;
  }

  if (loading) {

return <Loader/>

}

  if(error){

return <h2>{error}</h2>

}

  return (
    <div className="app">
      <Navbar />

      <main className="container">
        <Stats stations={sortedStations} />

        <div className="toolbar">
          <SearchBar
            searchText={searchText}
            setSearchText={setSearchText}
          />

          <Filter
            stations={stations}
            selectedState={selectedState}
            setSelectedState={setSelectedState}
          />

          <Sort
            sortType={sortType}
            setSortType={setSortType}
          />
        </div>

        <WeatherList stations={sortedStations} />
      </main>

      <Footer />
    </div>
  );
}

export default App;