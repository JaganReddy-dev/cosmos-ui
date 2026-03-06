import ComponentSidebar from "../Components/Organisms/ComponentSidebar";
import { Outlet } from "react-router";

const ComponentsLayout = () => {
  return (
    <div className="bg-gray-150 relative flex min-h-screen">
      {/* Dot grid */}
      <div className="pointer-events-none absolute inset-0 dot-grid" />

      <ComponentSidebar />

      <main className="relative z-10 flex-1 overflow-y-auto p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default ComponentsLayout;
