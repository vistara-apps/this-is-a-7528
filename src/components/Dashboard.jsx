import React from 'react';
import { Globe, Zap, DollarSign, TrendingUp, ArrowRight, Star } from 'lucide-react';

function Dashboard({ user, setActiveTab }) {
  const features = [
    {
      id: 'world-generator',
      title: 'Dynamic World Generation',
      description: 'Create unique, evolving Roblox environments with AI-powered blueprints',
      icon: Globe,
      color: 'text-green-400',
      bgColor: 'bg-green-400/10',
    },
    {
      id: 'logic-flow',
      title: 'LogicFlow Scripting',
      description: 'Visual scripting interface for complex gameplay mechanics',
      icon: Zap,
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-400/10',
    },
    {
      id: 'economy',
      title: 'Economy Design Studio',
      description: 'Design and simulate in-experience economies and monetization',
      icon: DollarSign,
      color: 'text-blue-400',
      bgColor: 'bg-blue-400/10',
    },
    {
      id: 'visibility',
      title: 'Pre-Launch Visibility',
      description: 'Generate promotional assets and player acquisition strategies',
      icon: TrendingUp,
      color: 'text-purple-400',
      bgColor: 'bg-purple-400/10',
    },
  ];

  const recentProjects = [
    { name: 'Medieval Castle World', type: 'World Blueprint', updated: '2 hours ago' },
    { name: 'Quest System Logic', type: 'Logic Flow', updated: '1 day ago' },
    { name: 'RPG Economy Setup', type: 'Economy Config', updated: '3 days ago' },
  ];

  return (
    <div className="space-y-8">
      <div className="text-center py-8">
        <h1 className="text-5xl font-bold text-white mb-4">
          Welcome to ProjectVerse Routes
        </h1>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          Your dynamic Roblox world generator and economy co-pilot. Create amazing games with AI-powered tools.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <div
              key={feature.id}
              onClick={() => setActiveTab(feature.id)}
              className="bg-surface border border-gray-700 rounded-lg p-6 hover:border-gray-600 transition-all duration-200 cursor-pointer group shadow-card"
            >
              <div className="flex items-start space-x-4">
                <div className={`p-3 rounded-lg ${feature.bgColor}`}>
                  <Icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-accent transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-gray-300 mb-4">
                    {feature.description}
                  </p>
                  <div className="flex items-center text-accent group-hover:text-white transition-colors">
                    <span className="text-sm font-medium">Get started</span>
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-surface border border-gray-700 rounded-lg p-6 shadow-card">
          <h3 className="text-xl font-semibold text-white mb-4">Recent Projects</h3>
          <div className="space-y-3">
            {recentProjects.map((project, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-gray-800/50">
                <div>
                  <p className="font-medium text-white">{project.name}</p>
                  <p className="text-sm text-gray-400">{project.type}</p>
                </div>
                <span className="text-sm text-gray-400">{project.updated}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-surface border border-gray-700 rounded-lg p-6 shadow-card">
          <h3 className="text-xl font-semibold text-white mb-4">Quick Stats</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Worlds Generated</span>
              <span className="text-2xl font-bold text-accent">12</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Scripts Created</span>
              <span className="text-2xl font-bold text-primary">8</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-300">Economy Configs</span>
              <span className="text-2xl font-bold text-yellow-400">5</span>
            </div>
            <div className="flex items-center space-x-2 pt-2 border-t border-gray-700">
              <Star className="w-4 h-4 text-yellow-400" />
              <span className="text-sm text-gray-300">
                Current Plan: <span className="capitalize text-white">{user.subscriptionTier}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;