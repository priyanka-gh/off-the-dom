// The web side of "Screens, not URLs": the same Home and Details with React
// Router 7 in Chrome. Bundled and driven by web.mjs.
import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, useNavigate, useParams } from 'react-router';

const t0 = performance.now();
const log = (s) => window.logs.push(`${String(Math.round(performance.now() - t0)).padStart(6)} ms  ${s}`);
window.logs = [];

function Home() {
  const [count, setCount] = useState(0);
  const navigate = useNavigate();
  useEffect(() => {
    log('Home mounted');
    const id = setInterval(() => log('Home timer still running'), 2000);
    return () => { clearInterval(id); log('Home unmounted'); };
  }, []);
  return (
    <div>
      <p id="count">Count: {count}</p>
      <button id="add" onClick={() => setCount((c) => c + 1)}>add one</button>
      <button id="open" onClick={() => navigate('/details/42')}>open 42</button>
    </div>
  );
}
function Details() {
  const { id } = useParams();
  useEffect(() => { log(`Details ${id} mounted`); return () => log(`Details ${id} unmounted`); }, [id]);
  return <p>Details for {id}</p>;
}
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/details/:id" element={<Details />} />
    </Routes>
  </BrowserRouter>,
);
