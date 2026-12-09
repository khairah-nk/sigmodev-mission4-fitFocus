function FilterButtons({ options, selected, onSelect, icons = {}, counts }) {
  return (
    <div className="filter-row">
      {options.map((option) => (
        <button
          key={option}
          className={option === selected ? "filter-btn active" : "filter-btn"}
          onClick={() => onSelect(option)}
          aria-pressed={option === selected}
        >
          {icons[option] && <span className="filter-icon">{icons[option]}</span>}
          {option}
          {counts && <span className="filter-count">{counts[option] || 0}</span>}
        </button>
      ))}
    </div>
  );
}

export default FilterButtons;
