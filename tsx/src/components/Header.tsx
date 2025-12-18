import { NavLink } from "react-router-dom";

export function Header() {
  return (
    <header className="fixed top-0 left-0 w-full bg-gray-100 border-b z-50">
      <nav className="flex justify-center gap-6 p-4">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive
              ? "text-blue-600 border-b-2 border-blue-600 font-medium"
              : "text-gray-700 hover:text-blue-500 font-medium"
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/pdbview"
          className={({ isActive }) =>
            isActive
              ? "text-blue-600 border-b-2 border-blue-600 font-medium"
              : "text-gray-700 hover:text-blue-500 font-medium"
          }
        >
          PDBView
        </NavLink>
      </nav>
    </header>
  );
}
