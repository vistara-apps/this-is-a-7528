import React, { useState } from 'react';
import { TrendingUp, Image, Video, Share2, Download } from 'lucide-react';

function VisibilityTools({ user }) {
  const [gameInfo, setGameInfo] = useState({
    title: '',
    genre: 'adventure',
    description: '',
    targetAge: '13+',
    features: []
  });

  const [generatedAssets, setGeneratedAssets] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const genres = [
    'Adventure', 'Action', 'RPG', 'Simulation', 'Racing', 'Horror',
    'Puzzle', 'Strategy', 'Social', 'Tycoon', 'Fighting', 'Sports'
  ];

  const ageRatings = ['All Ages', '9+', '13+', '17+'];

  const featureOptions = [
    'Multiplayer', 'Single Player', 'Voice Chat', 'Custom Characters',
    'Building System', 'PvP Combat', 'Quests', 'Mini-Games',
    'Economy System', 'Social Features', 'Pets', 'Vehicles'
  ];

  const assetTypes = [
    { id: 'logo', name: 'Game Logo', description: 'Professional logo design' },
    { id: 'banner', name: 'Social Media Banner', description: 'Twitter/Discord banner' },
    { id: 'thumbnail', name: 'Game Thumbnail', description: 'Roblox game thumbnail' },
    { id: 'trailer', name: 'Trailer Script', description: 'Video trailer outline' },
    { id: 'posts', name: 'Social Media Posts', description: 'Pre-written promotional posts' },
    { id: 'description', name: 'Game Description', description: 'Compelling game description' }
  ];

  const strategies = [
    {
      title: 'Social Media Presence',
      description: 'Build a following before launch',
      tasks: [
        'Create Twitter account for game updates',
        'Join Roblox developer Discord servers',
        'Post development progress regularly',
        'Engage with other developers'
      ]
    },
    {
      title: 'Community Building',
      description: 'Foster an engaged player base',
      tasks: [
        'Create a Discord server for your game',
        'Host beta testing sessions',
        'Collect and implement player feedback',
        'Create exclusive perks for early supporters'
      ]
    },
    {
      title: 'Launch Strategy',
      description: 'Maximize initial visibility',
      tasks: [
        'Coordinate with Roblox events',
        'Partner with content creators',
        'Submit to game showcases',
        'Time launch for optimal traffic'
      ]
    }
  ];

  const handleFeatureToggle = (feature) => {
    setGameInfo(prev => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter(f => f !== feature)
        : [...prev.features, feature]
    }));
  };

  const generateAssets = async () => {
    if (!gameInfo.title.trim()) return;
    
    setIsGenerating(true);
    
    // Simulate asset generation
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const assets = [
      {
        type: 'logo',
        title: 'Game Logo Design',
        content: `Modern ${gameInfo.genre} game logo featuring bold typography and thematic elements. Colors: Blue gradient with white accents. Style: Clean, professional, memorable.`,
        downloadUrl: '#'
      },
      {
        type: 'description',
        title: 'Game Description',
        content: `🎮 ${gameInfo.title} - The Ultimate ${gameInfo.genre} Experience!

Join thousands of players in this exciting ${gameInfo.genre} adventure! ${gameInfo.description}

⭐ Features:
${gameInfo.features.map(f => `• ${f}`).join('\n')}

🎯 Perfect for ages ${gameInfo.targetAge}
🔥 Regular updates with new content
👥 Active community and support

Join now and start your adventure!`,
        downloadUrl: '#'
      },
      {
        type: 'posts',
        title: 'Social Media Posts',
        content: `Post 1: 🚀 Exciting news! ${gameInfo.title} is launching soon! Get ready for an amazing ${gameInfo.genre} experience! #Roblox #Gaming

Post 2: 👀 Sneak peek at ${gameInfo.title}! What do you think of these features? [List top 3 features] #GameDev

Post 3: 🎉 LAUNCH DAY! ${gameInfo.title} is now live on Roblox! Join thousands of players already playing! [Link]`,
        downloadUrl: '#'
      },
      {
        type: 'trailer',
        title: 'Trailer Script',
        content: `${gameInfo.title} - Trailer Script (30 seconds)

[0-5s] Hook: "Ready for the ultimate ${gameInfo.genre} adventure?"
[5-15s] Showcase: Quick montage of key features
[15-25s] Social proof: "Join thousands of players..."
[25-30s] Call to action: "Play now on Roblox!"

Key visuals: Gameplay footage, character customization, ${gameInfo.features.slice(0, 2).join(', ')}`,
        downloadUrl: '#'
      }
    ];
    
    setGeneratedAssets(assets);
    setIsGenerating(false);
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <div className="flex items-center justify-center space-x-3 mb-4">
          <TrendingUp className="w-8 h-8 text-purple-400" />
          <h1 className="text-3xl font-bold text-white">Pre-Launch Visibility Tools</h1>
        </div>
        <p className="text-gray-300 max-w-2xl mx-auto">
          Generate promotional assets and strategies to maximize your game's visibility and player acquisition.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-6">
          <div className="bg-surface border border-gray-700 rounded-lg p-6 shadow-card">
            <h3 className="text-xl font-semibold text-white mb-6">Game Information</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Game Title</label>
                <input
                  type="text"
                  value={gameInfo.title}
                  onChange={(e) => setGameInfo(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter your game title..."
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Genre</label>
                <select
                  value={gameInfo.genre}
                  onChange={(e) => setGameInfo(prev => ({ ...prev, genre: e.target.value }))}
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                >
                  {genres.map(genre => (
                    <option key={genre} value={genre.toLowerCase()}>{genre}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Target Age</label>
                <select
                  value={gameInfo.targetAge}
                  onChange={(e) => setGameInfo(prev => ({ ...prev, targetAge: e.target.value }))}
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white focus:ring-2 focus:ring-purple-400 focus:border-transparent"
                >
                  {ageRatings.map(age => (
                    <option key={age} value={age}>{age}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Game Description</label>
                <textarea
                  value={gameInfo.description}
                  onChange={(e) => setGameInfo(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe what makes your game unique..."
                  rows={3}
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:ring-2 focus:ring-purple-400 focus:border-transparent resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Key Features</label>
                <div className="grid grid-cols-1 gap-2">
                  {featureOptions.map(feature => (
                    <label key={feature} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={gameInfo.features.includes(feature)}
                        onChange={() => handleFeatureToggle(feature)}
                        className="rounded border-gray-600 text-purple-400 focus:ring-purple-400"
                      />
                      <span className="text-sm text-gray-300">{feature}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                onClick={generateAssets}
                disabled={isGenerating || !gameInfo.title.trim()}
                className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white py-3 rounded-md transition-colors flex items-center justify-center space-x-2"
              >
                {isGenerating ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Generating Assets...</span>
                  </>
                ) : (
                  <>
                    <Image className="w-5 h-5" />
                    <span>Generate Promotional Assets</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          {generatedAssets.length > 0 ? (
            <div className="space-y-4">
              {generatedAssets.map((asset, index) => (
                <div key={index} className="bg-surface border border-gray-700 rounded-lg p-6 shadow-card">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-white">{asset.title}</h3>
                    <button className="flex items-center space-x-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-md transition-colors text-sm">
                      <Download className="w-4 h-4" />
                      <span>Download</span>
                    </button>
                  </div>
                  <div className="bg-gray-900 rounded-md p-4">
                    <pre className="text-sm text-gray-300 whitespace-pre-wrap">{asset.content}</pre>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-surface border border-gray-700 rounded-lg p-12 text-center shadow-card">
              <TrendingUp className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-300 mb-2">Ready to Generate</h3>
              <p className="text-gray-400">
                Fill out your game information to generate promotional assets and marketing materials.
              </p>
            </div>
          )}

          <div className="bg-surface border border-gray-700 rounded-lg p-6 shadow-card">
            <h3 className="text-xl font-semibold text-white mb-6">Launch Strategies</h3>
            <div className="space-y-6">
              {strategies.map((strategy, index) => (
                <div key={index} className="border border-gray-600 rounded-lg p-4">
                  <h4 className="font-semibold text-accent mb-2">{strategy.title}</h4>
                  <p className="text-gray-300 text-sm mb-3">{strategy.description}</p>
                  <ul className="space-y-1">
                    {strategy.tasks.map((task, taskIndex) => (
                      <li key={taskIndex} className="flex items-center space-x-2">
                        <input type="checkbox" className="rounded border-gray-600 text-purple-400 focus:ring-purple-400" />
                        <span className="text-sm text-gray-300">{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default VisibilityTools;