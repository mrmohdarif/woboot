import { ActionIcon } from '../assets/icons';
import {HealthIcons} from "../assets/HealthIcons"
import { Warning } from '../assets/Warning';
export default function CameraTable({ data, onDelete }) {
  return (
    <table className="camera-table">
      <thead>
        <tr>
          <th>
            <input type="checkbox" />
          </th>
          <th>NAME</th>
          <th>HEALTH</th>
          <th>LOCATION</th>
          <th>RECORDER</th>
          <th>TASKS</th>
          <th>STATUS</th>
          <th>ACTIONS</th>
        </tr>
      </thead>

      <tbody>
        {data.map((cam) => (
          <tr key={cam.id}>
            <td>
              <input type="checkbox" />
            </td>

            <td>
              <div className="name-cell">
                {cam.current_status == 'Online' ? (
                  <span className="dot green" />
                ) : (
                  <span className="dot red" />
                )}
                <div>
                  <div className="name-Flags">
                    <strong>{cam.name}</strong>
                    {cam.hasWarning && <Warning />}
                  </div>
                  <p className="camEmail">
                    {cam.email || 'sherwinwilliams@wobot.ai'}
                  </p>
                </div>
              </div>
            </td>

            <td>
              <HealthIcons health={cam.health} status={cam.current_status} />
            </td>
            <td>{cam.location}</td>
            <td>{cam.recorder || 'N/A'}</td>
            <td>{cam.tasks ? `${cam.tasks} Tasks` : 'N/A'}</td>

            <td>
              <span className={`status ${cam.status.toLowerCase()}`}>
                {cam.status}
              </span>
            </td>

            <td>
              <button
                className="delete-btn"
                title="Delete"
                onClick={() => onDelete(cam.id)}
              >
                <ActionIcon />
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
