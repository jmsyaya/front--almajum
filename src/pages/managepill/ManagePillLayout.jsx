import { Outlet } from "react-router-dom";

const ManagePillLayout = () => {
  return (
    <>
      {/* 필요하면 서브 헤더 */}
      <Outlet />
    </>
  );
};

export default ManagePillLayout;
