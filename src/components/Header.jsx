// Top bar: logo, the two tab buttons and a reset button

function Header({ tab, setTab, onReset }) {
  return (
    <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 py-3">
      {/* Logo */}
      <div className="d-flex align-items-center gap-2">
        <div className="logo-box">〰</div>
        <span className="brand-name">FITFOCUS</span>
        <span className="tag-pill d-none d-sm-inline">EXERCISE &amp; MEAL TRACKER</span>
      </div>

      {/* Tabs */}
      <nav className="tab-group">
        <button
          className={tab === "workouts" ? "tab-btn active" : "tab-btn"}
          onClick={() => setTab("workouts")}
        >
          🏋️ Workouts
        </button>
        <button
          className={tab === "nutrition" ? "tab-btn active" : "tab-btn"}
          onClick={() => setTab("nutrition")}
        >
          🍽️ Nutrition &amp; Calories
        </button>
      </nav>

      <button className="btn btn-sm btn-outline-secondary" onClick={onReset}>
        ↺ Reset Demo
      </button>
    </div>
  );
}

export default Header;
