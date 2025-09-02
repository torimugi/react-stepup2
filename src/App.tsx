import './App.css'
import { useState, useCallback } from 'react'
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

  const closeTextChange = useCallback(() => {
    setOpen(false);
  }, [setOpen]);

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
          className="w-16 h-8 bg-blue-300 border border-gray-400 rounded-md"
          >表示</button>
        </div>
        <div>
          <ChildArea 
          open={open} 
          onClickClose={closeTextChange}
          />
        </div>
      </div>
    </>
  )
}

export default App;
