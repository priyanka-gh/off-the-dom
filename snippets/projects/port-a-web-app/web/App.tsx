import { useEffect, useState } from 'react';
import { add, toggle, visible, type Report } from '../native/sample-assets/reports';

const load = (): Report[] => JSON.parse(localStorage.getItem('reports') ?? '[]');

export default function App() {
  const [reports, setReports] = useState(load);
  const [street, setStreet] = useState('');
  const [onlyOpen, setOnlyOpen] = useState(false);
  useEffect(() => localStorage.setItem('reports', JSON.stringify(reports)), [reports]);

  return (
    <main className="page">
      <h1>Potholes</h1>
      <form onSubmit={(e) => { e.preventDefault(); setReports(add(reports, street)); setStreet(''); }}>
        <input value={street} onChange={(e) => setStreet(e.target.value)} placeholder="Street" />
        <button>Add</button>
      </form>
      <label>
        <input type="checkbox" checked={onlyOpen} onChange={(e) => setOnlyOpen(e.target.checked)} /> Only open
      </label>
      <ul>
        {visible(reports, onlyOpen).map((r) => (
          <li key={r.id} className={r.fixed ? 'fixed' : ''} onClick={() => setReports(toggle(reports, r.id))}>{r.street}</li>
        ))}
      </ul>
    </main>
  );
}
