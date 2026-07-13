function WeatherCard({ station }) {

  return (

    <div className="weather-card">

      <h2>{station.state_ut}</h2>

      <div className="info">

        <p>

          🌦 AWS Stations

          <span>

            {station.automatic_weather_station__aws_}

          </span>

        </p>

        <p>

          🌧 Rain Gauge

          <span>

            {station.automatic_rain_gauge__arg_}

          </span>

        </p>

        <p>

          🌱 Agro AWS

          <span>

            {station.agro_aws}

          </span>

        </p>

      </div>

    </div>

  );

}

export default WeatherCard;