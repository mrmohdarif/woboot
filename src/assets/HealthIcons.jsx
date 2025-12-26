import { Cloud } from "./Cloud";
import { Server } from "./Server";
import "../assets/Gridcircle.css"
import { GradeCircle } from "./GradeCircle";
import { OfflineCamera } from "./OfflineCamera";
export  function HealthIcons({ health,status=true }) {
    console.log('sjkfb', health, status);
  return (
    <div className="health-icons">
      <Cloud />

      {status == 'Online' ? (
        <GradeCircle grade={health.cloud} />
      ) : (
        <OfflineCamera />
      )}
      <Server />
      {status == 'Online'  ? <GradeCircle grade={health.device} /> : <OfflineCamera />}
    </div>
  );
}
