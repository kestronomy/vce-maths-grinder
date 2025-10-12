// app/dashboard/components/Sidebar.tsx
export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-900 text-white flex flex-col p-4">
        <header className="flex items-center gap-3 py-2 px-4 w-full bg-gray/900 backdrop-blur z-20 border-">
            <img
            src="/Bazaart_20251002_091105_499_cleanup__2_-removebg-preview.png"
            alt="VCE Maths Grinder Logo"
            className="w-20 h-20 object-contain"
            />
            <span className="text-xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-purple-500 to-pink-400" style={{ fontFamily: 'Montserrat, Arial, sans-serif' }}>VCE Maths Grinder</span>
      </header>
      <div className="my-4 flex-1">
        <nav className="flex flex-col gap-3">
        <a href="/dashboard">🏠 Home</a>
        <a href="/dashboard/profile">👤 Profile</a>
        <a href="/dashboard/settings">⚙️ Settings</a>
      </nav>
      </div>
    </aside>
  );
}