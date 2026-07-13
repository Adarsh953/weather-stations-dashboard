import WeatherCard from "./WeatherCard";

function WeatherList({ stations }) {

  if (stations.length === 0) {

    return (

      <h2
        style={{
          textAlign: "center",
          marginTop: "40px",
          color: "#666"
        }}
      >
        No State Found
      </h2>

    );

  }

  return (

    <div className="weather-list">

      {stations.map((station) => (

        <WeatherCard

          key={station.sl__no_}

          station={station}

        />

      ))}

    </div>

  );

}

export default WeatherList;