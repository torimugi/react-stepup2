import { Outlet, Link, useNavigate } from "react-router-dom";

const Page1 = () => {
  const arr = [...Array(100).keys()];
  console.log(arr);

  const navigate = useNavigate();

  const onClickDetailA = () => {
    navigate("detailA");
  }

  return (
    <div>
      <p>Page1ページです</p>
      <Link to="detailA" state={arr}>Page1DetailA</Link>
      <br />
      <Link to={{ pathname: "detailB" }}>Page1DetailB</Link>
      <br />
      <button onClick={onClickDetailA}>DetailA</button>
      <Outlet />
    </div>
  );
};

export default Page1;
