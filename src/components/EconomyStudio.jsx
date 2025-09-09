import React, { useState } from 'react';
import { DollarSign, TrendingUp, Calculator, Save } from 'lucide-react';

function EconomyStudio({ user }) {
  const [economyConfig, setEconomyConfig] = useState({
    gamePasses: [],
    developerProducts: [],
    currencies: [
      { name: 'Coins', symbol: '🪙', baseValue: 1 },
      { name: 'Gems', symbol: '💎', baseValue: 10 }
    ],
    pricing: {
      coinMultiplier: 1,
      gemMultiplier: 10
    }
  });

  const [newGamePass, setNewGamePass] = useState({
    name: '',
    description: '',
    price: '',
    benefits: []
  });

  const [newProduct, setNewProduct] = useState({
    name: '',
    type: 'consumable',
    price: '',
    currency: 'robux'
  });

  const [simulation, setSimulation] = useState(null);

  const gamePassBenefits = [
    'Double XP', 'Extra Lives', 'Premium Currency', 'Exclusive Areas',
    'Special Abilities', 'Cosmetic Items', 'VIP Status', 'Fast Travel'
  ];

  const productTypes = [
    { id: 'consumable', name: 'Consumable', description: 'Single-use items' },
    { id: 'currency', name: 'Currency Pack', description: 'In-game currency bundles' },
    { id: 'cosmetic', name: 'Cosmetic', description: 'Visual customizations' },
    { id: 'utility', name: 'Utility', description: 'Helpful tools and features' }
  ];

  const addGamePass = () => {
    if (newGamePass.name && newGamePass.price) {
      setEconomyConfig(prev => ({
        ...prev,
        gamePasses: [...prev.gamePasses, { ...newGamePass, id: Date.now() }]
      }));
      setNewGamePass({ name: '', description: '', price: '', benefits: [] });
    }
  };

  const addDeveloperProduct = () => {
    if (newProduct.name && newProduct.price) {
      setEconomyConfig(prev => ({
        ...prev,
        developerProducts: [...prev.developerProducts, { ...newProduct, id: Date.now() }]
      }));
      setNewProduct({ name: '', type: 'consumable', price: '', currency: 'robux' });
    }
  };

  const simulateEconomy = () => {
    const simulation = {
      totalGamePasses: economyConfig.gamePasses.length,
      totalProducts: economyConfig.developerProducts.length,
      estimatedRevenue: {
        low: economyConfig.gamePasses.reduce((sum, pass) => sum + (parseInt(pass.price) || 0), 0) * 0.1,
        medium: economyConfig.gamePasses.reduce((sum, pass) => sum + (parseInt(pass.price) || 0), 0) * 0.3,
        high: economyConfig.gamePasses.reduce((sum, pass) => sum + (parseInt(pass.price) || 0), 0) * 0.7
      },
      recommendations: [
        'Consider offering a starter pack for new players',
        'Balance premium currency prices with progression',
        'Add seasonal or limited-time offers',
        'Implement loyalty rewards for returning players'
      ]
    };
    setSimulation(simulation);
  };

  const toggleBenefit = (benefit) => {
    setNewGamePass(prev => ({
      ...prev,
      benefits: prev.benefits.includes(benefit)
        ? prev.benefits.filter(b => b !== benefit)
        : [...prev.benefits, benefit]
    }));
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <div className="flex items-center justify-center space-x-3 mb-4">
          <DollarSign className="w-8 h-8 text-blue-400" />
          <h1 className="text-3xl font-bold text-white">Economy Design Studio</h1>
        </div>
        <p className="text-gray-300 max-w-2xl mx-auto">
          Design and simulate your in-experience economy with game passes, developer products, and currency systems.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 space-y-6">
          <div className="bg-surface border border-gray-700 rounded-lg p-6 shadow-card">
            <h3 className="text-xl font-semibold text-white mb-6">Game Passes</h3>
            
            <div className="space-y-4 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  value={newGamePass.name}
                  onChange={(e) => setNewGamePass(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Game Pass Name"
                  className="px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                />
                <input
                  type="number"
                  value={newGamePass.price}
                  onChange={(e) => setNewGamePass(prev => ({ ...prev, price: e.target.value }))}
                  placeholder="Price (Robux)"
                  className="px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                />
              </div>
              
              <textarea
                value={newGamePass.description}
                onChange={(e) => setNewGamePass(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Description"
                rows={2}
                className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-400 focus:border-transparent resize-none"
              />

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Benefits</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {gamePassBenefits.map(benefit => (
                    <label key={benefit} className="flex items-center space-x-2 cursor-pointer text-sm">
                      <input
                        type="checkbox"
                        checked={newGamePass.benefits.includes(benefit)}
                        onChange={() => toggleBenefit(benefit)}
                        className="rounded border-gray-600 text-blue-400 focus:ring-blue-400"
                      />
                      <span className="text-gray-300">{benefit}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                onClick={addGamePass}
                className="bg-blue-400 hover:bg-blue-500 text-white px-6 py-2 rounded-md transition-colors"
              >
                Add Game Pass
              </button>
            </div>

            <div className="space-y-3">
              {economyConfig.gamePasses.map(pass => (
                <div key={pass.id} className="bg-gray-800/50 p-4 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-white">{pass.name}</h4>
                    <span className="text-blue-400 font-bold">{pass.price} R$</span>
                  </div>
                  <p className="text-sm text-gray-300 mb-2">{pass.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {pass.benefits.map(benefit => (
                      <span key={benefit} className="px-2 py-1 bg-blue-400/20 text-blue-300 text-xs rounded">
                        {benefit}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-surface border border-gray-700 rounded-lg p-6 shadow-card">
            <h3 className="text-xl font-semibold text-white mb-6">Developer Products</h3>
            
            <div className="space-y-4 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="text"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Product Name"
                  className="px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                />
                <select
                  value={newProduct.type}
                  onChange={(e) => setNewProduct(prev => ({ ...prev, type: e.target.value }))}
                  className="px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                >
                  {productTypes.map(type => (
                    <option key={type.id} value={type.id}>{type.name}</option>
                  ))}
                </select>
                <input
                  type="number"
                  value={newProduct.price}
                  onChange={(e) => setNewProduct(prev => ({ ...prev, price: e.target.value }))}
                  placeholder="Price"
                  className="px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-400 focus:border-transparent"
                />
              </div>

              <button
                onClick={addDeveloperProduct}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md transition-colors"
              >
                Add Product
              </button>
            </div>

            <div className="space-y-3">
              {economyConfig.developerProducts.map(product => (
                <div key={product.id} className="bg-gray-800/50 p-4 rounded-lg flex justify-between items-center">
                  <div>
                    <h4 className="font-medium text-white">{product.name}</h4>
                    <p className="text-sm text-gray-400 capitalize">{product.type}</p>
                  </div>
                  <span className="text-green-400 font-bold">{product.price} R$</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-surface border border-gray-700 rounded-lg p-6 shadow-card">
            <h3 className="text-xl font-semibold text-white mb-4">Economy Simulation</h3>
            
            <button
              onClick={simulateEconomy}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-md transition-colors flex items-center justify-center space-x-2 mb-6"
            >
              <Calculator className="w-5 h-5" />
              <span>Run Simulation</span>
            </button>

            {simulation && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-gray-800/50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-400">{simulation.totalGamePasses}</div>
                    <div className="text-sm text-gray-400">Game Passes</div>
                  </div>
                  <div className="text-center p-3 bg-gray-800/50 rounded-lg">
                    <div className="text-2xl font-bold text-green-400">{simulation.totalProducts}</div>
                    <div className="text-sm text-gray-400">Products</div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-white mb-2">Revenue Projection</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-300">Conservative:</span>
                      <span className="text-green-400">{simulation.estimatedRevenue.low.toFixed(0)} R$</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Moderate:</span>
                      <span className="text-yellow-400">{simulation.estimatedRevenue.medium.toFixed(0)} R$</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Optimistic:</span>
                      <span className="text-green-400">{simulation.estimatedRevenue.high.toFixed(0)} R$</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-white mb-2">Recommendations</h4>
                  <ul className="space-y-1">
                    {simulation.recommendations.map((rec, index) => (
                      <li key={index} className="text-sm text-gray-300">• {rec}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          <div className="bg-surface border border-gray-700 rounded-lg p-6 shadow-card">
            <h3 className="text-xl font-semibold text-white mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full bg-gray-700 hover:bg-gray-600 text-white py-2 px-4 rounded-md transition-colors flex items-center justify-center space-x-2">
                <Save className="w-4 h-4" />
                <span>Save Configuration</span>
              </button>
              <button className="w-full bg-gray-700 hover:bg-gray-600 text-white py-2 px-4 rounded-md transition-colors flex items-center justify-center space-x-2">
                <TrendingUp className="w-4 h-4" />
                <span>Export Analytics</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EconomyStudio;