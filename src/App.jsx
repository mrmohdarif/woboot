import { useEffect, useState } from 'react';
import { getCameras } from './api/cameraApi';
import Header from './components/Header';
import Filters from './components/Filters';
import CameraTable from './components/CameraTable';
import Pagination from './components/Pagination';
import woboot from './assets/woboot.svg';
import './App.css';

export default function App() {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  useEffect(() => {
    getCameras().then((res) => setData(res.data.data || []));
  }, []);

  // Delete camera (frontend only)
  const handleDelete = (id) => {
    setData((prev) => prev.filter((cam) => cam.id !== id));
  };

  const filtered = data.filter(
    (cam) =>
      cam.name.toLowerCase().includes(search.toLowerCase()) &&
      (status ? cam.status === status : true),
  );

  // PAGINATION (FIXED)
  const total = filtered.length;
  const start = (page - 1) * pageSize;
  const paginatedData = filtered.slice(start, start + pageSize);

  // Reset page when filters or pageSize change
  useEffect(() => {
    setPage(1);
  }, [search, status, pageSize]);

  return (
    <>
      <div className="woboot">
        <img src={woboot} height={36} width={162} alt="wobot" />
      </div>

      <div className="layout">
        <Header search={search} setSearch={setSearch} />
        <Filters status={status} setStatus={setStatus} />

        {/* TABLE */}
        <CameraTable data={paginatedData} onDelete={handleDelete} />

        {/* PAGINATION */}
        <Pagination
          page={page}
          setPage={setPage}
          pageSize={pageSize}
          setPageSize={setPageSize}
          total={total}
        />
      </div>
    </>
  );
}
