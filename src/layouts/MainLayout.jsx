import { Outlet } from "react-router-dom";

export function MainLayout() {
  return (
    <div className="app-container">
      <header>
        <h1>Aplikasi Catatan Pribadi</h1>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
