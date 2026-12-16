import { Requests } from "../../../pages/Market";

import Bannar from "./Bannar";
import MainCards from "./MainCards";

const ControlPanalMain = ({ user, log }) => {
  return (
    <div className="min-h-fit pb-10">
      <Bannar log={log} user={user} />

      <Requests user={user} stats={(values) => <MainCards values={values} />} />
    </div>
  );
};

export default ControlPanalMain;
