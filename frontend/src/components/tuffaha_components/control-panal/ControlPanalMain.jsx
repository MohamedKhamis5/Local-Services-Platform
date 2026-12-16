import { Requests } from "../../../pages/Market";
import { Link } from "react-router-dom";
import Bannar from "./Bannar";
import MainCards from "./MainCards";

const ControlPanalMain = ({ user, log }) => {
  return (
    <div className="min-h-fit pb-10">
      <Bannar log={log} user={user} />
      <div className="market" style={{ minHeight: 0, padding: 12 }}>
        <Link to="/create-request">طلب خدمة جديدة</Link>
        <Link to="/my-requests">طلباتي</Link>
      </div>
      <Requests user={user} stats={(values) => <MainCards values={values} />} />
    </div>
  );
};

export default ControlPanalMain;
