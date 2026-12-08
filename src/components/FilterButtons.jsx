// A row of pill buttons. Used for muscle groups and meal types.
// options = list of names, selected = the active one, onSelect = what to do on click

function FilterButtons({ options, selected, onSelect }) {
  return (
    <div className="d-flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          className={option === selected ? "filter-btn active" : "filter-btn"}
          onClick={() => onSelect(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export default FilterButtons;
