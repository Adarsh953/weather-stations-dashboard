function Sort({ sortType, setSortType }) {

  return (

    <select
      className="filter"
      value={sortType}
      onChange={(e) => setSortType(e.target.value)}
    >

      <option>A-Z</option>

      <option>Z-A</option>

      <option>Highest AWS</option>

      <option>Lowest AWS</option>

    </select>

  );

}

export default Sort;