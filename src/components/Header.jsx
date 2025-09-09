import React, { useState } from 'react';
import { Crown, User, Settings } from 'lucide-react';

function Header({ user, setUser }) {
  const [showUpgrade, setShowUpgrade] = useState(false);

  const handleUpgrade = (tier) => {
    setUser({ ...user, subscriptionTier: tier });
    setShowUpgrade(false);
  };

  return (
    <header className="bg-surface border-b border-gray-700 px-6 py-4 relative z-10">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center glow">
            <div className="w-4 h-4 bg-white rounded-full"></div>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">ProjectVerse Routes</h1>
            <p className="text-sm text-gray-400">Your dynamic Roblox world generator</p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Crown className={`w-5 h-5 ${user.subscriptionTier === 'free' ? 'text-gray-400' : 'text-yellow-400'}`} />
            <span className="text-sm capitalize">{user.subscriptionTier} Plan</span>
            {user.subscriptionTier === 'free' && (
              <button
                onClick={() => setShowUpgrade(!showUpgrade)}
                className="text-accent hover:text-white transition-colors text-sm"
              >
                Upgrade
              </button>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <User className="w-5 h-5 text-gray-400" />
            <span className="text-sm">{user.email}</span>
          </div>

          <Settings className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
        </div>
      </div>

      {showUpgrade && (
        <div className="absolute top-full right-6 mt-2 bg-surface border border-gray-700 rounded-lg p-4 shadow-card min-w-64">
          <h3 className="text-lg font-semibold mb-3">Upgrade Your Plan</h3>
          <div className="space-y-3">
            <div className="border border-gray-600 rounded-md p-3">
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium">Advanced Plan</span>
                <span className="text-accent">$10/month</span>
              </div>
              <ul className="text-sm text-gray-300 space-y-1 mb-3">
                <li>• Advanced world parameters</li>
                <li>• Economy design tools</li>
                <li>• Enhanced AI generation</li>
              </ul>
              <button
                onClick={() => handleUpgrade('advanced')}
                className="w-full bg-primary hover:bg-blue-600 text-white py-2 rounded-md transition-colors"
              >
                Upgrade
              </button>
            </div>
            <div className="border border-gray-600 rounded-md p-3">
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium">Pro Plan</span>
                <span className="text-accent">$25/month</span>
              </div>
              <ul className="text-sm text-gray-300 space-y-1 mb-3">
                <li>• Everything in Advanced</li>
                <li>• Player acquisition tools</li>
                <li>• Priority support</li>
                <li>• Custom integrations</li>
              </ul>
              <button
                onClick={() => handleUpgrade('pro')}
                className="w-full bg-accent hover:bg-green-600 text-white py-2 rounded-md transition-colors"
              >
                Upgrade
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;