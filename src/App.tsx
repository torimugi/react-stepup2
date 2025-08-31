import './App.css'

import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="flex flex-col">
        <div>
          <label>入力</label>
          <input type="text" className="border border-gray-300 rounded-md"></input>
          </div>
        <div>
          <button className="rounded-md text-blue-600">表示</button>
        </div>
      </div>
    </>
  )
}

export default App
