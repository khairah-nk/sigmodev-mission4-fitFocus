function SessionPanel({ session, onChangeSets, onRemove, onClear }) {
  let totalKcal = 0;
  let totalSets = 0;
  let totalMins = 0;
  session.forEach((item) => {
    totalKcal += item.kcalPerSet * item.chosenSets;
    totalSets += item.chosenSets;
    totalMins += item.minsPerSet * item.chosenSets;
  });

  return (
    <aside className="white-card side-panel">
      <div className="d-flex justify-content-between align-items-center border-bottom pb-3">
        <div>
          <h2 className="h6 fw-bold mb-0">Today's Session</h2>
          <small className="text-muted">Sets &amp; calorie builder</small>
        </div>
        {session.length > 0 && (
          <button className="link-btn" onClick={onClear}>
            Clear Session
          </button>
        )}
      </div>

      <div className="totals-strip row g-0 text-center my-3">
        <div className="col">
          <div className="tiny-label">Est. Burn</div>
          <span className="mono fw-bold text-amber">{totalKcal}</span> <small className="text-muted">kcal</small>
        </div>
        <div className="col border-start border-end">
          <div className="tiny-label">Volume</div>
          <span className="mono fw-bold">{totalSets}</span> <small className="text-muted">sets</small>
        </div>
        <div className="col">
          <div className="tiny-label">Duration</div>
          <span className="mono fw-bold">{Math.round(totalMins)}</span> <small className="text-muted">min</small>
        </div>
      </div>

      {session.length === 0 ? (
        <div className="empty-box">
          <p className="small fw-semibold mb-1">Your session is empty</p>
          <p className="small text-muted mb-0">Tap "+ Add to Session" on any exercise to start.</p>
        </div>
      ) : (
        <div className="scroll-list">
          {session.map((item) => (
            <div className="list-item" key={item.id}>
              <div className="d-flex justify-content-between align-items-start">
                <div className="small fw-semibold text-truncate me-2">{item.name}</div>
                <button
                  className="remove-btn"
                  onClick={() => onRemove(item)}
                  title="Remove exercise"
                  aria-label={`Remove ${item.name}`}
                >
                  ✕
                </button>
              </div>

              <div className="d-flex justify-content-between align-items-center">
                <div className="mono small text-amber text-truncate me-2">
                  {item.kcalPerSet * item.chosenSets} kcal{" "}
                  <span className="text-muted fw-normal">({item.kcalPerSet}/set)</span>
                </div>
                <div className="d-flex align-items-center gap-1 flex-shrink-0">
                  <button
                    className="step-btn"
                    onClick={() => onChangeSets(item, -1)}
                    aria-label={`One set less of ${item.name}`}
                  >
                    −
                  </button>
                  <span className="mono small fw-bold text-center" style={{ width: "56px", whiteSpace: "nowrap" }}>
                    {item.chosenSets} sets
                  </span>
                  <button
                    className="step-btn"
                    onClick={() => onChangeSets(item, 1)}
                    aria-label={`One set more of ${item.name}`}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </aside>
  );
}

export default SessionPanel;
