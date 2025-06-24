import React from 'react';
import Home from './pages/Home';


const App = () => {
  return (
    <div
  className="min-h-screen relative bg-black text-white"
  style={{
    backgroundImage:
      "radial-gradient(1200px at 50% 50%, rgba(255,255,255,0.08), rgba(0,0,0,1))",
  }}
>
  <div className="min-h-screen flex flex-col items-stretch justify-center w-full">
    <Home />
  </div>
</div>

  );
};

export default App;
