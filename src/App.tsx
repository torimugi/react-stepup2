import './App.css'
import { useState } from 'react'
import { ChildArea } from './ChildArea';

function App() {
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);

  const onTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };

  const openTextChange = () => {
    setOpen(!open);
  };

  return (
    <>
      <div className="flex flex-col gap-6">
        <div>
          <input 
          value={text} 
          onChange={onTextChange} 
          type="text" 
          className="border border-gray-300 rounded-md"
          />
          </div>
        <div>
          <button 
          onClick={openTextChange} 
          className="border border-gray-300 rounded-md text-blue-500"
          >表示</button>
        </div>
        <div>
          <ChildArea open={open}/>
        </div>
      </div>
    </>
  )
}

export default App;
