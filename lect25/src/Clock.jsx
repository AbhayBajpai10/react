import React, { useEffect, useState } from "react";

function Clock({color,bg}) {
  const [t, sett] = useState(0);
  useEffect(() => {
    setInterval(() => {
      sett(new Date().toLocaleTimeString());
    }, 1000);
  }, []);
  return (
    <div>
      <h1 style={{color:color,backgroundColor:bg, width:"120px",padding:"10px"}}>{t}</h1>
    </div>
  );
}

export default Clock;
