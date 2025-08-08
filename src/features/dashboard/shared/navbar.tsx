import { useSidebarStore } from "@/store/sidebar-link";

export function Navbar() {
  const { activeLink } = useSidebarStore();
  return (
    <nav className="w-full h-[10%] px-5 flex justify-between items-center  border-b-1 border-[var(--mantine-color-gray-2)]">
      <h1>{activeLink.label}</h1>
    </nav>
  );
}
