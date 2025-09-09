import React from 'react';
import { Home, Globe, Zap, DollarSign, TrendingUp } from 'lucide-react';

function Sidebar({ activeTab, setActiveTab }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'world-generator', label: 'World Generator', icon: Globe },
    { id: 'logic-flow', label: 'LogicFlow Assistant', icon: Zap },
    { id: 'economy', label: 'Economy Studio', icon: DollarSign },
    { id: 'visibility', label: 'Visibility Tools', icon: TrendingUp },
  ];

  return (
    <aside className="fixed left-0 top-16 w-64 h-screen bg-surface border-r border-gray-700 p-4">
      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-primary text-white glow-blue'
                  : 'text-gray-300 hover:bg-gray-700 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;