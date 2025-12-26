import { SearchIcon } from '../assets/icons';

export default function Header({ search, setSearch }) {
  return (
    <div className="header">
      <div>
        <h1>Cameras</h1>
        <p>Manage your cameras here.</p>
      </div>

      <div className="search-box">
        <input
          placeholder="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <SearchIcon />
      </div>
    </div>
  );
}
