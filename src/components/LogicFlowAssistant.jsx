import React, { useState } from 'react';
import { Zap, Play, Code, Download } from 'lucide-react';

function LogicFlowAssistant({ user }) {
  const [description, setDescription] = useState('');
  const [generatedScript, setGeneratedScript] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [flowType, setFlowType] = useState('gameplay');

  const flowTypes = [
    { id: 'gameplay', name: 'Gameplay Mechanics', example: 'Player collects 10 coins, door unlocks' },
    { id: 'ui', name: 'UI Interactions', example: 'Button click triggers menu animation' },
    { id: 'events', name: 'Event Systems', example: 'Daily reward system with streak tracking' },
    { id: 'combat', name: 'Combat Logic', example: 'Health system with damage and healing' },
    { id: 'economy', name: 'Economy Scripts', example: 'Shop system with currency exchange' }
  ];

  const examplePrompts = [
    'Create a quest system where players talk to NPCs to receive tasks',
    'Make a platforming challenge with moving platforms and checkpoints',
    'Build a racing system with lap counting and finish line detection',
    'Design a crafting system where players combine items to create new ones',
    'Create a pet following system with loyalty mechanics'
  ];

  const generateScript = async () => {
    if (!description.trim()) return;
    
    setIsGenerating(true);
    
    // Simulate AI script generation
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    const scripts = {
      gameplay: `-- ${description}
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local player = Players.LocalPlayer
local playerGui = player:WaitForChild("PlayerGui")

-- Main gameplay logic
local function initializeGameplay()
    local character = player.Character or player.CharacterAdded:Wait()
    local humanoid = character:WaitForChild("Humanoid")
    
    -- Implementation based on your description
    print("Gameplay system initialized")
end

-- Connect events
player.CharacterAdded:Connect(initializeGameplay)
if player.Character then
    initializeGameplay()
end`,
      
      ui: `-- ${description}
local Players = game:GetService("Players")
local TweenService = game:GetService("TweenService")

local player = Players.LocalPlayer
local playerGui = player:WaitForChild("PlayerGui")

-- UI Animation handler
local function createUITween(object, properties, duration)
    local tweenInfo = TweenInfo.new(
        duration or 0.5,
        Enum.EasingStyle.Quad,
        Enum.EasingDirection.Out
    )
    return TweenService:Create(object, tweenInfo, properties)
end

-- UI Logic implementation
print("UI system ready")`,
      
      events: `-- ${description}
local Players = game:GetService("Players")
local DataStoreService = game:GetService("DataStoreService")

local eventDataStore = DataStoreService:GetDataStore("EventSystem")

-- Event system
local EventSystem = {}

function EventSystem:TriggerEvent(eventName, player, data)
    -- Process event based on description
    print("Event triggered:", eventName)
end

return EventSystem`,
      
      combat: `-- ${description}
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

-- Combat system
local Combat = {}

function Combat:DealDamage(target, amount)
    local humanoid = target:FindFirstChild("Humanoid")
    if humanoid then
        humanoid.Health = math.max(0, humanoid.Health - amount)
        return true
    end
    return false
end

function Combat:Heal(target, amount)
    local humanoid = target:FindFirstChild("Humanoid")
    if humanoid then
        humanoid.Health = math.min(humanoid.MaxHealth, humanoid.Health + amount)
        return true
    end
    return false
end

return Combat`,
      
      economy: `-- ${description}
local Players = game:GetService("Players")
local MarketplaceService = game:GetService("MarketplaceService")

-- Economy system
local Economy = {}

function Economy:GetPlayerCurrency(player)
    -- Retrieve player currency from data store
    return 0
end

function Economy:ModifyCurrency(player, amount)
    -- Modify player currency
    print("Currency modified for", player.Name, "by", amount)
end

function Economy:ProcessPurchase(player, itemId, cost)
    local currentCurrency = self:GetPlayerCurrency(player)
    if currentCurrency >= cost then
        self:ModifyCurrency(player, -cost)
        return true
    end
    return false
end

return Economy`
    };

    setGeneratedScript(scripts[flowType] || scripts.gameplay);
    setIsGenerating(false);
  };

  const useExamplePrompt = (prompt) => {
    setDescription(prompt);
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <div className="flex items-center justify-center space-x-3 mb-4">
          <Zap className="w-8 h-8 text-yellow-400" />
          <h1 className="text-3xl font-bold text-white">LogicFlow Scripting Assistant</h1>
        </div>
        <p className="text-gray-300 max-w-2xl mx-auto">
          Describe your desired gameplay mechanics and get AI-generated Luau scripts for your Roblox game.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="bg-surface border border-gray-700 rounded-lg p-6 shadow-card">
            <h3 className="text-xl font-semibold text-white mb-4">Script Configuration</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Script Type</label>
                <select
                  value={flowType}
                  onChange={(e) => setFlowType(e.target.value)}
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white focus:ring-2 focus:ring-yellow-400 focus:border-transparent"
                >
                  {flowTypes.map(type => (
                    <option key={type.id} value={type.id}>{type.name}</option>
                  ))}
                </select>
                <p className="text-xs text-gray-400 mt-1">
                  {flowTypes.find(t => t.id === flowType)?.example}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Describe Your Logic</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe what you want the script to do..."
                  rows={6}
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:ring-2 focus:ring-yellow-400 focus:border-transparent resize-none"
                />
              </div>

              <button
                onClick={generateScript}
                disabled={isGenerating || !description.trim()}
                className="w-full bg-yellow-400 hover:bg-yellow-500 disabled:bg-gray-600 disabled:cursor-not-allowed text-black py-3 rounded-md transition-colors flex items-center justify-center space-x-2 font-medium"
              >
                {isGenerating ? (
                  <>
                    <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
                    <span>Generating Script...</span>
                  </>
                ) : (
                  <>
                    <Code className="w-5 h-5" />
                    <span>Generate Luau Script</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="bg-surface border border-gray-700 rounded-lg p-6 shadow-card">
            <h3 className="text-lg font-semibold text-white mb-4">Example Prompts</h3>
            <div className="space-y-2">
              {examplePrompts.map((prompt, index) => (
                <button
                  key={index}
                  onClick={() => useExamplePrompt(prompt)}
                  className="w-full text-left p-3 rounded-md bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white transition-colors text-sm"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {generatedScript ? (
            <div className="bg-surface border border-gray-700 rounded-lg p-6 shadow-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-white">Generated Script</h3>
                <div className="flex space-x-2">
                  <button className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md transition-colors text-sm">
                    <Play className="w-4 h-4" />
                    <span>Test</span>
                  </button>
                  <button className="flex items-center space-x-2 bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors text-sm">
                    <Download className="w-4 h-4" />
                    <span>Download</span>
                  </button>
                </div>
              </div>
              
              <div className="bg-gray-900 rounded-md p-4 overflow-x-auto">
                <pre className="text-sm text-gray-300">
                  <code>{generatedScript}</code>
                </pre>
              </div>
              
              <div className="mt-4 p-4 bg-yellow-400/10 border border-yellow-400/20 rounded-md">
                <h4 className="text-yellow-400 font-medium mb-2">Implementation Notes</h4>
                <ul className="text-sm text-gray-300 space-y-1">
                  <li>• Copy this script to ServerScriptService or StarterPlayerScripts</li>
                  <li>• Modify variables and functions to match your game setup</li>
                  <li>• Test thoroughly before publishing to your game</li>
                  <li>• Consider security implications for client vs server scripts</li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="bg-surface border border-gray-700 rounded-lg p-12 text-center shadow-card">
              <Zap className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-300 mb-2">Ready to Generate</h3>
              <p className="text-gray-400">
                Describe your desired gameplay mechanics to generate custom Luau scripts for your Roblox game.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default LogicFlowAssistant;