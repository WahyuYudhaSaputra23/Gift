import { useEffect, useState } from "react";
export default function ConfettiBurst({ trigger }) {
  const [burst, setBurst] = useState(false);
  useEffect(() => { if (trigger) { setBurst(true); const t = setTimeout(()=>setBurst(false), 1500); return ()=>clearTimeout(t);} }, [trigger]);
  if (!burst) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {[...Array(40)].map((_, i) => (
        <span
          key={i}
          className="absolute block w-2 h-3"
          style={{
            left: `${Math.random()*100}%`,
            top: '-10px',
            background: ['#E11D48','#F59E0B','#10B981','#3B82F6','#EF4444'][i%5],
            transform: `rotate(${Math.random()*360}deg)`,
            animation: `fall ${1+Math.random()*1}s linear ${Math.random()*0.3}s forwards`
          }}
        />
      ))}
    </div>
  );
}
