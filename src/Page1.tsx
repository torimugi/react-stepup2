import { Outlet, Link } from "react-router-dom";

const Page1 = () => {
  return (
    <div>
      <p>Page1ページです</p>
      <Link to="detailA">Page1DetailA</Link>
      <br />
      <Link to="detailB">Page1DetailB</Link>
      
      <Outlet />
    </div>
  );
};

export default Page1;
