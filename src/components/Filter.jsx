function Filter({
  stations,
  selectedState,
  setSelectedState
}) {

  const states = [
    "All States",
    ...new Set(
      stations
        .map((item) => item.state_ut)
        .filter(Boolean)
    )
  ];

  return (

    <select
      className="filter"
      value={selectedState}
      onChange={(e) => setSelectedState(e.target.value)}
    >

      {states.map((state) => (

        <option
          key={state}
          value={state}
        >
          {state}
        </option>

      ))}

    </select>

  );
}

export default Filter;