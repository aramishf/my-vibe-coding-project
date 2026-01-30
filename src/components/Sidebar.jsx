import { useState } from 'react';
import { Home, Search, Plus, Heart, User, MoreVertical } from 'lucide-react';

const Sidebar = () => {
  const [activeIcon, setActiveIcon] = useState('home');

  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'search', icon: Search, label: 'Search' },
    { id: 'create', icon: Plus, label: 'Create' },
    { id: 'activity', icon: Heart, label: 'Activity' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="fixed left-0 top-0 bottom-0 w-[70px] bg-black border-r border-[#1a1a1a] z-50">
      <div className="flex flex-col h-full py-3">
        {/* Logo */}
        <div className="flex justify-center py-3 pb-6">
          <button className="p-3 text-white hover:bg-[#0a0a0a] rounded-lg transition-colors">
            <div className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center">
              <span className="text-xl font-bold">@</span>
            </div>
          </button>
        </div>

        {/* Navigation Icons */}
        <div className="flex-1 flex flex-col items-center gap-5 pt-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveIcon(item.id)}
                className={`p-3 rounded-lg transition-colors ${
                  activeIcon === item.id
                    ? 'text-white'
                    : 'text-[#777777] hover:text-[#999999] hover:bg-[#0a0a0a]'
                }`}
                aria-label={item.label}
              >
                <Icon size={26} strokeWidth={2} />
              </button>
            );
          })}
        </div>

        {/* More Menu */}
        <div className="flex justify-center pt-3">
          <button
            className="p-3 text-[#777777] hover:text-[#999999] hover:bg-[#0a0a0a] rounded-lg transition-colors"
            aria-label="More"
          >
            <MoreVertical size={26} strokeWidth={2} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Sidebar;
