import {memo} from "react";

export const ChildArea = memo((props: {open: boolean, onClickClose: () => void}) => {
const {open, onClickClose} = props;

console.log("子コンポーネントがレンダリングされました");

const data = [...Array(2000).keys()]
data.forEach(() => {
  console.log("...");
});

  return (
    <>
    {open ? (    
        <div className="bg-blue-200 rounded-md w-100 h-50">   
    <p>子コンポーネント</p>
    <button onClick={onClickClose}>閉じる</button>
    </div>
) : (null)}
    </>
  )
});