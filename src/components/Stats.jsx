function Stats({ stations }) {

  const totalStates = stations.length;

  const totalAWS = stations.reduce(
    (total, station) =>
      total + Number(station.automatic_weather_station__aws_ || 0),
    0
  );

  const totalRainGauge = stations.filter(
    (station) => station.automatic_rain_gauge__arg_ !== "NA"
  ).length;

  const totalAgroAWS = stations.filter(
    (station) => station.agro_aws !== "NA"
  ).length;

  return (
    <div className="stats">

      <div className="card">
        <h3>States / UT</h3>
        <h2>{totalStates}</h2>
      </div>

      <div className="card">
        <h3>Total AWS</h3>
        <h2>{totalAWS}</h2>
      </div>

      <div className="card">
        <h3>Rain Gauge</h3>
        <h2>{totalRainGauge}</h2>
      </div>

      <div className="card">
        <h3>Agro AWS</h3>
        <h2>{totalAgroAWS}</h2>
      </div>

    </div>
  );
}

export default Stats;