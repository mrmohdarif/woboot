import { Doubleleft, Doubleright, Leftarrow, Rightarrow } from "../assets/Arrows";
import "./Pagination.css"
export default function Pagination({
  page,
  setPage,
  pageSize,
  setPageSize,
  total,
}) {
  const totalPages = Math.ceil(total / pageSize);

  const start = (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);

  return (
    <div className="pagination">
      {/* Page size */}
      <select
        className="page-size"
        value={pageSize}
        onChange={(e) => {
          setPageSize(Number(e.target.value));
          setPage(1);
        }}
      >
        <option value={10}>10</option>
        <option value={20}>20</option>
        <option value={50}>50</option>
      </select>

      {/* Range */}
      <span className="range">
        {start}–{end} of {total}
      </span>

      {/* Controls */}
      <div className="page-controls">
        <button onClick={() => setPage(1)} disabled={page === 1}>
           <Doubleleft/>
        </button>

        <button onClick={() => setPage(page - 1)} disabled={page === 1}>
          <Leftarrow/>
        </button>

        <button
          onClick={() => setPage(page + 1)}
          disabled={page === totalPages}
        >
          <Rightarrow/>
        </button>

        <button
          onClick={() => setPage(totalPages)}
          disabled={page === totalPages}
        >
           <Doubleright/>
        </button>
      </div>
    </div>
  );
}