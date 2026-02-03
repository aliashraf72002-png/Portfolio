
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { Home, Portfolio, About, Contact } from './pages';
import { AdminLogin, Dashboard, ProjectEditor, ProfileSettings, WebsiteSettings, SkillsManager, SecuritySettings } from './admin';
import { AppState, Activity } from './types';
import { getAppState, saveAppState } from './services/storage';
import { Menu, X, Settings, LogOut, User, LayoutGrid, Hammer } from 'lucide-react';

const MaintenanceMode = () => (
  <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
    <div className="p-6 bg-purple-50 text-purple-600 rounded-full mb-8">
      <Hammer size={48} />
    </div>
    <h1 className="text-4xl font-black mb-4 uppercase tracking-tighter">Under Maintenance</h1>
    <p className="text-gray-500 max-w-md font-medium">
      We're currently updating the site to bring you a better experience. Please check back in a few moments.
    </p>
  </div>
);

const Navbar = ({ profile, isAuthenticated }: { profile: any, isAuthenticated: boolean }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith('/admin');

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/portfolio' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  if (isAdminPath) return null;

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="text-xl font-extrabold tracking-tighter text-gray-900">
          {profile.fullName.toUpperCase()}
          <span className="text-purple-600">.</span>
        </Link>

        <div className="hidden md:flex items-center space-x-8">
          {links.map((link) => (
            <Link 
              key={link.path} 
              to={link.path} 
              className={`text-sm font-medium transition-colors ${location.pathname === link.path ? 'text-purple-600' : 'text-gray-600 hover:text-black'}`}
            >
              {link.name}
            </Link>
          ))}
          {isAuthenticated ? (
            <Link to="/admin/dashboard" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Settings size={20} className="text-gray-600" />
            </Link>
          ) : (
            <Link to="/admin/login" className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <User size={20} className="text-gray-400" />
            </Link>
          )}
        </div>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-gray-100 p-6 flex flex-col space-y-4 shadow-xl">
          {links.map((link) => (
            <Link key={link.path} to={link.path} onClick={() => setIsOpen(false)} className="text-lg font-medium text-gray-900 pb-2">{link.name}</Link>
          ))}
          {isAuthenticated && <Link to="/admin/dashboard" onClick={() => setIsOpen(false)} className="text-purple-600 font-bold">Dashboard</Link>}
        </div>
      )}
    </nav>
  );
};

const AdminSidebar = ({ onLogout }: { onLogout: () => void }) => {
  const location = useLocation();
  const menu = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: <LayoutGrid size={18} /> },
    { name: 'Projects', path: '/admin/projects/new', icon: <Settings size={18} />, activeMatch: '/admin/projects' },
    { name: 'Skills', path: '/admin/skills', icon: <Settings size={18} /> },
    { name: 'Profile', path: '/admin/profile', icon: <User size={18} /> },
    { name: 'Site Settings', path: '/admin/settings', icon: <Settings size={18} /> },
    { name: 'Security', path: '/admin/security', icon: <Settings size={18} /> },
  ];

  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen fixed left-0 top-0 p-6 flex flex-col">
      <div className="mb-12">
        <h2 className="text-xl font-black tracking-tighter uppercase">Admin CMS<span className="text-purple-500">.</span></h2>
      </div>
      <nav className="flex-1 space-y-2">
        {menu.map(item => (
          <Link 
            key={item.path} 
            to={item.path} 
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold text-sm ${
              location.pathname === item.path || (item.activeMatch && location.pathname.startsWith(item.activeMatch))
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-900/20' 
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {item.icon} {item.name}
          </Link>
        ))}
      </nav>
      <div className="pt-6 border-t border-white/10">
        <button onClick={onLogout} className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-400/10 transition-all font-bold text-sm">
          <LogOut size={18} /> Logout
        </button>
        <Link to="/" className="mt-4 flex items-center gap-3 px-4 py-3 w-full rounded-xl text-gray-400 hover:text-white transition-all font-bold text-sm">
           View Live Site
        </Link>
      </div>
    </aside>
  );
};

const AppContent = ({ 
  state, 
  updateState, 
  isAuthenticated, 
  handleLogin, 
  handleLogout, 
  addActivity 
}: { 
  state: AppState, 
  updateState: (updater: (prev: AppState) => AppState) => void,
  isAuthenticated: boolean,
  handleLogin: () => void,
  handleLogout: () => void,
  addActivity: (type: Activity['type'], description: string) => void
}) => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  if (state.settings.maintenanceMode && !isAdmin && location.pathname !== '/admin/login') {
    return <MaintenanceMode />;
  }

  return (
    <div className={`${isAdmin && isAuthenticated ? 'pl-64' : ''}`}>
      {isAdmin && isAuthenticated && <AdminSidebar onLogout={handleLogout} />}
      {!isAdmin && <Navbar profile={state.profile} isAuthenticated={isAuthenticated} />}
      
      <main className={`${!isAdmin ? 'pt-20' : ''} min-h-screen`}>
        <Routes>
          <Route path="/" element={<Home profile={state.profile} projects={state.projects} socials={state.socials} skills={state.skills} />} />
          <Route path="/portfolio" element={<Portfolio projects={state.projects} />} />
          <Route path="/about" element={<About profile={state.profile} skills={state.skills} />} />
          <Route path="/contact" element={<Contact profile={state.profile} socials={state.socials} />} />

          <Route path="/admin/login" element={isAuthenticated ? <Navigate to="/admin/dashboard" /> : <AdminLogin onLogin={handleLogin} />} />
          <Route path="/admin/dashboard" element={isAuthenticated ? <Dashboard state={state} onUpdate={updateState} /> : <Navigate to="/admin/login" />} />
          <Route path="/admin/projects/new" element={isAuthenticated ? <ProjectEditor onUpdate={updateState} addActivity={addActivity} /> : <Navigate to="/admin/login" />} />
          <Route path="/admin/projects/edit/:id" element={isAuthenticated ? <ProjectEditor onUpdate={updateState} state={state} addActivity={addActivity} /> : <Navigate to="/admin/login" />} />
          <Route path="/admin/profile" element={isAuthenticated ? <ProfileSettings state={state} onUpdate={updateState} addActivity={addActivity} /> : <Navigate to="/admin/login" />} />
          <Route path="/admin/settings" element={isAuthenticated ? <WebsiteSettings state={state} onUpdate={updateState} addActivity={addActivity} /> : <Navigate to="/admin/login" />} />
          <Route path="/admin/skills" element={isAuthenticated ? <SkillsManager state={state} onUpdate={updateState} addActivity={addActivity} /> : <Navigate to="/admin/login" />} />
          <Route path="/admin/security" element={isAuthenticated ? <SecuritySettings onUpdate={updateState} addActivity={addActivity} /> : <Navigate to="/admin/login" />} />
        </Routes>
      </main>
      
      {!isAdmin && <Footer profile={state.profile} socials={state.socials} />}
    </div>
  );
};

export default function App() {
  const [state, setState] = useState<AppState>(getAppState());
  const [isAuthenticated, setIsAuthenticated] = useState(!!sessionStorage.getItem('admin_token'));

  useEffect(() => {
    saveAppState(state);
    if (state.settings.siteTitle) document.title = state.settings.siteTitle;
  }, [state]);

  const handleLogout = () => {
    sessionStorage.removeItem('admin_token');
    setIsAuthenticated(false);
  };

  const handleLogin = () => {
    sessionStorage.setItem('admin_token', 'true');
    setIsAuthenticated(true);
  };

  const updateState = (updater: (prev: AppState) => AppState) => {
    setState(prev => updater(prev));
  };

  const addActivity = (type: Activity['type'], description: string) => {
    updateState(prev => ({
      ...prev,
      activities: [{ id: Math.random().toString(36).substr(2, 9), type, description, timestamp: Date.now() }, ...prev.activities].slice(0, 50)
    }));
  };

  return (
    <HashRouter>
      <AppContent 
        state={state} 
        updateState={updateState} 
        isAuthenticated={isAuthenticated} 
        handleLogin={handleLogin} 
        handleLogout={handleLogout} 
        addActivity={addActivity}
      />
    </HashRouter>
  );
}

const Footer = ({ profile, socials }: { profile: any, socials: any[] }) => (
  <footer className="bg-white border-t border-gray-100 pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 text-center md:text-left">
      <div className="col-span-2 space-y-4">
        <h3 className="text-2xl font-bold">{profile.fullName}<span className="text-purple-600">.</span></h3>
        <p className="text-gray-500 max-w-sm mx-auto md:mx-0">{profile.tagline}</p>
        <div className="flex justify-center md:justify-start space-x-4">
          {socials.filter(s => s.isVisible).map(s => (
            <a key={s.id} href={s.url} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-purple-600 transition-colors text-sm font-bold uppercase tracking-wider">{s.platform}</a>
          ))}
        </div>
      </div>
      <div>
        <h4 className="font-bold mb-4 uppercase text-xs tracking-widest text-gray-400">Navigation</h4>
        <ul className="space-y-2 text-gray-500 text-sm font-medium">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/portfolio">Portfolio</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold mb-4 uppercase text-xs tracking-widest text-gray-400">Info</h4>
        <p className="text-sm text-gray-500 mb-1">{profile.email}</p>
        <p className="text-sm text-gray-500">{profile.location}</p>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-6 mt-20 text-center text-xs text-gray-300 font-bold uppercase tracking-widest">
      &copy; {new Date().getFullYear()} {profile.fullName}. Built with Gemini & React.
    </div>
  </footer>
);
