const FILTERS = ["all", "active", "completed"];

const TodoFilter = ({ filter, onFilterChange, counts }) => {
  return (
    <div className="todo-filter">
      <span className="todo-count">
        {counts.active} item{counts.active !== 1 ? "s" : ""} left
      </span>
      <div className="filter-buttons">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            className={`btn btn-filter ${filter === f ? "active" : ""}`}
            onClick={() => onFilterChange(f)}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>
      {counts.completed > 0 && (
        <button
          type="button"
          className="btn btn-clear"
          onClick={() => onFilterChange("clear-completed")}
        >
          Clear completed
        </button>
      )}
    </div>
  );
};

export default TodoFilter;
