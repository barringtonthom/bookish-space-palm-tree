import { Outlet } from 'react-router-dom';
import Sidebar from './components/Sidebar';

export default function App() {
  return (
    <div className="app">
      <aside className="app-side">
        <Sidebar />
      </aside>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}
