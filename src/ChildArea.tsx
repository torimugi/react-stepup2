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
      <div className="flex justify-center">
        <div className="flex flex-col gap-6 bg-blue-100 rounded-md w-100 h-50 p-4 self-center">   
    <p>子コンポーネント</p>
    <button className="w-16 h-8 items-center self-center border-gray-400 border border-gray-400 rounded-md bg-blue-300" onClick={onClickClose}>閉じる</button>
    </div>
      </div> 
) : (null)}
    </>
  )
});