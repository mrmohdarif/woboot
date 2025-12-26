import { useState } from 'react';
import { Location } from '../assets/Location';
import { Status } from '../assets/Status';
import "./Filter.css"
export default function Filters({ status, setStatus }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="filters">
      <button className="filter-btn">
        <Location />
        <span>Location</span>
      </button>

      <div className="custom-select">
        <button className="filter-btn" onClick={() => setOpen(!open)}>
          <Status />
          <span>{status || 'Status'}</span>
        </button>

        {open && (
          <ul className="dropdown">
            <li
              onClick={() => {
                setStatus('');
                setOpen(false);
              }}
            >
              All
            </li>
            <li
              onClick={() => {
                setStatus('Active');
                setOpen(false);
              }}
            >
              Active
            </li>
            <li
              onClick={() => {
                setStatus('Inactive');
                setOpen(false);
              }}
            >
              Inactive
            </li>
          </ul>
        )}
      </div>
    </div>
  );
}
