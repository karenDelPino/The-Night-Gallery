import { NavLink } from "react-router-dom";

import { House, Grid2X2, Plus, BookHeart } from "lucide-react";

import "./BottomNav.css";

const navigationItems = [
  {
    path: "/",
    label: "Inicio",
    icon: House,
  },
  {
    path: "/galeria",
    label: "Galería",
    icon: Grid2X2,
  },
  {
    path: "/subir",
    label: "Subir",
    icon: Plus,
    featured: true,
  },
  {
    path: "/mensajes",
    label: "Dedicatorias",
    icon: BookHeart,
  },
];

export default function BottomNav() {
  return (
    <nav className="lf-bottom-nav" aria-label="Navegación principal">
      <div className="lf-bottom-nav-inner">
        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `lf-nav-item
                                ${isActive ? "lf-nav-active" : ""}
                                ${item.featured ? "lf-nav-featured" : ""}`
              }
            >
              <span className="lf-nav-icon">
                <Icon size={25} strokeWidth={1.7} aria-hidden="true" />
              </span>

              <span className="lf-nav-label">{item.label}</span>

              <span className="lf-nav-indicator" aria-hidden="true" />
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
