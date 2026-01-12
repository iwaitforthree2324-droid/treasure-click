import { MAP_WIDTH, MAP_HEIGHT, POINT_RADIUS } from './constants/gameconfig';
import { useEffect, useState } from 'react'
import './App.css'

type Point = {
  x: number;
  y: number;
}

function App() {
  const [treasure, setTreasure] = useState<Point | null>(null);
  const [clickPoints, setClickPoints] = useState<Point[]>([]);
  const [isTreasureFound, setIsTreasureFound] = useState(false);

  const currentClick = clickPoints[clickPoints.length-1];
  // let isTreasureFound = false;

  useEffect(() => {
    const x = Math.random() * MAP_WIDTH;
    const y = Math.random() * MAP_HEIGHT;
    setTreasure({x, y});
    console.log("宝の位置",x,y);
  },[]);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if(!treasure) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.x;//map内でのx座標
    const clickY = e.clientY - rect.y;//map内でのy座標

    setClickPoints(prev => [...prev, {x: clickX, y: clickY}]);

    const dx = clickX - treasure.x;
    const dy = clickY - treasure.y;
    const distance = Math.sqrt(dx*dx+dy*dy);

    if(distance < 10){
      alert("宝を見つけました");
      setIsTreasureFound(true);
    }else{
     console.log(clickX, clickY);
    }
  }

  return (
    <>
      <h1>treasure-click</h1>
      <div id='map' onClick={handleClick}>
        {clickPoints.map((p,i) => (
          <div key={i} style={{
            position: 'absolute',
            left: p.x - POINT_RADIUS,
            top: p.y - POINT_RADIUS,
            width: POINT_RADIUS * 2,
            height: POINT_RADIUS * 2,
            background: "red",
            borderRadius: "50%",
          }}></div>
        ))}
        {isTreasureFound && treasure && (
          <div key="treasure" style={{
            position: 'absolute',
            left: treasure.x - POINT_RADIUS,
            top: treasure.y - POINT_RADIUS,
            width: POINT_RADIUS * 2,
            height: POINT_RADIUS * 2,
            background: "yellow",
            borderRadius: "50%",
          }}>
            
          </div>
        )}
      </div>
      <h2>current-click: (
        {currentClick && (
            `${Math.round(currentClick.x)},
            ${Math.round(currentClick.y)}`
        )})
      </h2>
      {treasure && 
        <h2>treasure position: (
          {Math.round(treasure.x)},
          {Math.round(treasure.y)}
        )</h2>
      }
    </>
  )
}

export default App
