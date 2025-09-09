import React, { useState } from 'react';
import { Globe, Sparkles, Download, RefreshCw } from 'lucide-react';

function WorldGenerator({ user }) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [worldConfig, setWorldConfig] = useState({
    name: '',
    theme: 'fantasy',
    biome: 'forest',
    size: 'medium',
    features: []
  });
  const [generatedBlueprint, setGeneratedBlueprint] = useState(null);

  const themes = [
    { id: 'fantasy', name: 'Fantasy', description: 'Medieval castles, magic, dragons' },
    { id: 'sci-fi', name: 'Sci-Fi', description: 'Futuristic cities, space stations' },
    { id: 'modern', name: 'Modern', description: 'Contemporary urban environments' },
    { id: 'horror', name: 'Horror', description: 'Spooky, atmospheric settings' },
    { id: 'adventure', name: 'Adventure', description: 'Exploration and discovery' }
  ];

  const biomes = [
    { id: 'forest', name: 'Forest', description: 'Dense woodland areas' },
    { id: 'desert', name: 'Desert', description: 'Arid landscapes with dunes' },
    { id: 'mountains', name: 'Mountains', description: 'Rocky peaks and valleys' },
    { id: 'ocean', name: 'Ocean', description: 'Underwater or coastal areas' },
    { id: 'arctic', name: 'Arctic', description: 'Frozen tundra and ice' }
  ];

  const features = [
    'Dynamic Weather', 'Day/Night Cycle', 'NPCs', 'Quests', 'Collectibles',
    'Mini-Games', 'Boss Battles', 'Secret Areas', 'Teleporters', 'Interactive Objects'
  ];

  const handleFeatureToggle = (feature) => {
    setWorldConfig(prev => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter(f => f !== feature)
        : [...prev.features, feature]
    }));
  };

  const generateWorld = async () => {
    setIsGenerating(true);
    
    // Simulate AI generation with delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const blueprint = {
      name: worldConfig.name || 'Untitled World',
      theme: worldConfig.theme,
      biome: worldConfig.biome,
      description: `A ${worldConfig.theme} ${worldConfig.biome} world with ${worldConfig.features.length} special features`,
      scriptHooks: [
        'game.Players.PlayerAdded:Connect(function(player))',
        '  -- Initialize player spawn',
        '  local character = player.CharacterAdded:Wait()',
        '  -- Set spawn location based on world parameters',
        'end)',
        '',
        'local function createWorldFeatures()',
        '  -- Dynamic world generation based on selected features',
        worldConfig.features.map(feature => `  -- Implement ${feature}`).join('\n'),
        'end'
      ],
      assets: [
        'Terrain generation script',
        'Lighting configuration',
        'Environment sounds',
        'Particle effects'
      ],
      recommendations: [
        `Perfect for ${worldConfig.theme} games`,
        `Consider adding ${worldConfig.biome}-specific NPCs`,
        'Balance difficulty for target age group',
        'Test on different devices for performance'
      ]
    };
    
    setGeneratedBlueprint(blueprint);
    setIsGenerating(false);
  };

  const canGenerate = user.subscriptionTier !== 'free' || !generatedBlueprint;

  return (
    <div className="space-y-8">
      <div className="text-center">
        <div className="flex items-center justify-center space-x-3 mb-4">
          <Globe className="w-8 h-8 text-accent" />
          <h1 className="text-3xl font-bold text-white">Dynamic World Generation Blueprint</h1>
        </div>
        <p className="text-gray-300 max-w-2xl mx-auto">
          Create unique, evolving Roblox environments with AI-powered blueprints based on your creative vision.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-surface border border-gray-700 rounded-lg p-6 shadow-card">
            <h3 className="text-xl font-semibold text-white mb-6">World Configuration</h3>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">World Name</label>
                <input
                  type="text"
                  value={worldConfig.name}
                  onChange={(e) => setWorldConfig(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter world name..."
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:ring-2 focus:ring-accent focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Theme</label>
                <select
                  value={worldConfig.theme}
                  onChange={(e) => setWorldConfig(prev => ({ ...prev, theme: e.target.value }))}
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white focus:ring-2 focus:ring-accent focus:border-transparent"
                >
                  {themes.map(theme => (
                    <option key={theme.id} value={theme.id}>{theme.name}</option>
                  ))}
                </select>
                <p className="text-xs text-gray-400 mt-1">
                  {themes.find(t => t.id === worldConfig.theme)?.description}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Biome</label>
                <select
                  value={worldConfig.biome}
                  onChange={(e) => setWorldConfig(prev => ({ ...prev, biome: e.target.value }))}
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white focus:ring-2 focus:ring-accent focus:border-transparent"
                >
                  {biomes.map(biome => (
                    <option key={biome.id} value={biome.id}>{biome.name}</option>
                  ))}
                </select>
                <p className="text-xs text-gray-400 mt-1">
                  {biomes.find(b => b.id === worldConfig.biome)?.description}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">World Size</label>
                <select
                  value={worldConfig.size}
                  onChange={(e) => setWorldConfig(prev => ({ ...prev, size: e.target.value }))}
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white focus:ring-2 focus:ring-accent focus:border-transparent"
                >
                  <option value="small">Small (512x512)</option>
                  <option value="medium">Medium (1024x1024)</option>
                  <option value="large">Large (2048x2048)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">Features</label>
                <div className="grid grid-cols-1 gap-2">
                  {features.map(feature => (
                    <label key={feature} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={worldConfig.features.includes(feature)}
                        onChange={() => handleFeatureToggle(feature)}
                        className="rounded border-gray-600 text-accent focus:ring-accent"
                      />
                      <span className="text-sm text-gray-300">{feature}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                onClick={generateWorld}
                disabled={!canGenerate || isGenerating}
                className="w-full bg-accent hover:bg-green-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white py-3 rounded-md transition-colors flex items-center justify-center space-x-2"
              >
                {isGenerating ? (
                  <RefreshCw className="w-5 h-5 animate-spin" />
                ) : (
                  <Sparkles className="w-5 h-5" />
                )}
                <span>{isGenerating ? 'Generating...' : 'Generate World Blueprint'}</span>
              </button>

              {!canGenerate && (
                <p className="text-sm text-yellow-400 text-center">
                  Free plan: 1 generation per session. Upgrade for unlimited generations.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          {generatedBlueprint ? (
            <div className="space-y-6">
              <div className="bg-surface border border-gray-700 rounded-lg p-6 shadow-card">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-white">Generated Blueprint</h3>
                  <button className="flex items-center space-x-2 bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors">
                    <Download className="w-4 h-4" />
                    <span>Export</span>
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-accent mb-2">World Overview</h4>
                    <p className="text-gray-300">{generatedBlueprint.description}</p>
                  </div>

                  <div>
                    <h4 className="font-medium text-accent mb-2">Script Hooks</h4>
                    <pre className="bg-gray-800 p-4 rounded-md text-sm text-gray-300 overflow-x-auto">
                      <code>{generatedBlueprint.scriptHooks.join('\n')}</code>
                    </pre>
                  </div>

                  <div>
                    <h4 className="font-medium text-accent mb-2">Required Assets</h4>
                    <ul className="space-y-1">
                      {generatedBlueprint.assets.map((asset, index) => (
                        <li key={index} className="text-gray-300 text-sm">• {asset}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-medium text-accent mb-2">Recommendations</h4>
                    <ul className="space-y-1">
                      {generatedBlueprint.recommendations.map((rec, index) => (
                        <li key={index} className="text-gray-300 text-sm">• {rec}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-surface border border-gray-700 rounded-lg p-12 text-center shadow-card">
              <Globe className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-300 mb-2">Ready to Generate</h3>
              <p className="text-gray-400">
                Configure your world parameters and click "Generate World Blueprint" to create your unique Roblox environment.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default WorldGenerator;