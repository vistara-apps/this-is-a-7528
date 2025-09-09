import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import WorldGenerator from './components/WorldGenerator';
import LogicFlowAssistant from './components/LogicFlowAssistant';
import EconomyStudio from './components/EconomyStudio';
import VisibilityTools from './components/VisibilityTools';
import Dashboard from './components/Dashboard';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useState({
    email: 'creator@example.com',
    subscriptionTier: 'free'
  });

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard user={user} setActiveTab={setActiveTab} />;
      case 'world-generator':
        return <WorldGenerator user={user} />;
      case 'logic-flow':
        return <LogicFlowAssistant user={user} />;
      case 'economy':
        return <EconomyStudio user={user} />;
      case 'visibility':
        return <VisibilityTools user={user} />;
      default:
        return <Dashboard user={user} setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-bg network-bg">
      <Header user={user} setUser={setUser} />
      <div className="flex">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1 p-6 ml-64">
          <div className="max-w-6xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;