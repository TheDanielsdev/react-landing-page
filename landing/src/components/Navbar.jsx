import { Bars3Icon } from "@heroicons/react/24/outline";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full bg-black/80 backdrop-blur-md z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold">Snaarp</h1>

        {/* Desktop Links */}
        <nav className="hidden md:flex space-x-8">
          <a href="#" className="hover:text-primary">Features</a>
          <a href="#" className="hover:text-primary">Solutions</a>
          <a href="#" className="hover:text-primary">Pricing</a>
          <a href="#" className="hover:text-primary">Contact</a>
        </nav>

        {/* Actions */}
        <div className="hidden md:flex space-x-4">
          <button className="px-4 py-2 rounded-lg border border-white">Login</button>
          <button className="px-4 py-2 rounded-lg bg-primary">Sign Up</button>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Bars3Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </header>
  );
}
