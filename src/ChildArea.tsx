export const ChildArea = (props: {open: boolean}) => {
const {open} = props;

console.log("子コンポーネントがレンダリングされました");

const data = [...Array(2000).keys()]
data.forEach(() => {
  console.log("...");
});

  return (
    <>
    {open ? (    
        <div>   
    <p className="bg-blue-200 rounded-md w-100 h-50">子コンポーネント</p>
    </div>
) : (null)}
    </>
  )
}