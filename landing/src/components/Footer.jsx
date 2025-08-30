export default function Footer() {
  return (
    <footer className="bg-black py-12 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 text-gray-400 text-sm">
        <div>
          <h4 className="font-bold text-white mb-4">Company</h4>
          <ul className="space-y-2">
            <li>About</li>
            <li>Careers</li>
            <li>Contact</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-white mb-4">Products</h4>
          <ul className="space-y-2">
            <li>Dashboard</li>
            <li>Security</li>
            <li>Integrations</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-white mb-4">Solutions</h4>
          <ul className="space-y-2">
            <li>SMBs</li>
            <li>Enterprises</li>
            <li>IT Teams</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-white mb-4">Connect</h4>
          <ul className="space-y-2">
            <li>Twitter</li>
            <li>LinkedIn</li>
            <li>GitHub</li>
          </ul>
        </div>
      </div>
      <p className="mt-12 text-center text-gray-600">© 2025 Snaarp. All rights reserved.</p>
    </footer>
  );
}
