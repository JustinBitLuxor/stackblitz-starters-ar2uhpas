'use client';

import React, { useState } from 'react';
import { Play, Grid, List, Filter, Heart, Star, Gamepad2, Trophy, Zap } from 'lucide-react';
import GameCardNew from '@/components/games/GameCardNew';
import GameListNew from '@/components/games/GameListNew';
import GameCategoriesNew from '@/components/games/GameCategoriesNew';
import { useGame } from '@/hooks/useGame';
import type { Game } from '@/types/game';

export default function GameDemoPage() {
  const [activeTab, setActiveTab] = useState<'cards' | 'list' | 'categories' | 'integration'>('integration');
  const [cardSize, setCardSize] = useState<'small' | 'normal' | 'large'>('normal');
  const [listLayout, setListLayout] = useState<'grid' | 'list'>('grid');
  const [categoryLayout, setCategoryLayout] = useState<'horizontal' | 'grid'>('horizontal');

  const { games, isLoading, favoriteGames } = useGame();

  // 示例游戏数据（用于卡片演示）
  const sampleGames = games.slice(0, 12);

  const handleGameClick = (game: Game) => {
    console.log('Game clicked:', game);
    // 这里可以添加导航逻辑
  };

  const handleCategoryChange = (category: string) => {
    console.log('Category changed:', category);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 页面头部 */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex items-center gap-3 mb-4">
            <Gamepad2 className="w-8 h-8" />
            <h1 className="text-3xl font-bold">Game System Demo</h1>
          </div>
          <p className="text-blue-100">
            展示新的标准化游戏系统组件 - GameCard, GameList, GameCategories
          </p>
          
          {/* 统计信息 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-center gap-2 mb-1">
                <Grid className="w-4 h-4" />
                <span className="text-sm opacity-90">总游戏</span>
              </div>
              <div className="text-2xl font-bold">{games.length}</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-center gap-2 mb-1">
                <Heart className="w-4 h-4" />
                <span className="text-sm opacity-90">收藏</span>
              </div>
              <div className="text-2xl font-bold">{favoriteGames.length}</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-center gap-2 mb-1">
                <Star className="w-4 h-4" />
                <span className="text-sm opacity-90">评分</span>
              </div>
              <div className="text-2xl font-bold">4.8</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="flex items-center gap-2 mb-1">
                <Trophy className="w-4 h-4" />
                <span className="text-sm opacity-90">热门</span>
              </div>
              <div className="text-2xl font-bold">156</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* 标签导航 */}
        <div className="mb-8 border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {[
              { id: 'integration', label: '完整演示', icon: Zap },
              { id: 'cards', label: 'GameCard', icon: Grid },
              { id: 'list', label: 'GameList', icon: List },
              { id: 'categories', label: 'Categories', icon: Filter },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* 完整演示标签 */}
        {activeTab === 'integration' && (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">完整游戏系统演示</h2>
              <p className="text-gray-600 mb-6">
                展示游戏分类、游戏列表和游戏卡片的完整集成效果
              </p>
            </div>

            {/* 游戏分类 */}
            <div className="bg-white rounded-xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">游戏分类</h3>
              <GameCategoriesNew
                onCategoryChange={handleCategoryChange}
                layout="horizontal"
              />
            </div>

            {/* 游戏列表 */}
            <div className="bg-white rounded-xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">游戏列表</h3>
              <GameListNew
                layout="grid"
                cardSize="normal"
                showFilters={true}
                showSearch={true}
                onGameClick={handleGameClick}
              />
            </div>
          </div>
        )}

        {/* GameCard 演示标签 */}
        {activeTab === 'cards' && (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">GameCard 组件演示</h2>
              <p className="text-gray-600 mb-6">
                展示不同尺寸和配置的游戏卡片组件
              </p>
            </div>

            {/* 控制面板 */}
            <div className="bg-white rounded-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">控制面板</h3>
              <div className="flex gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    卡片尺寸
                  </label>
                  <select
                    value={cardSize}
                    onChange={(e) => setCardSize(e.target.value as any)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="small">小</option>
                    <option value="normal">中</option>
                    <option value="large">大</option>
                  </select>
                </div>
              </div>
            </div>

            {/* 卡片演示 */}
            <div className="bg-white rounded-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">游戏卡片</h3>
              <div className={`grid gap-4 ${
                cardSize === 'small' ? 'grid-cols-6 md:grid-cols-8' :
                cardSize === 'large' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' :
                'grid-cols-3 md:grid-cols-4 lg:grid-cols-6'
              }`}>
                {sampleGames.map((game) => (
                  <div key={game.id} className="aspect-[3/4]">
                    <GameCardNew
                      game={game}
                      size={cardSize}
                      onClick={handleGameClick}
                      className="w-full h-full"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* GameList 演示标签 */}
        {activeTab === 'list' && (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">GameList 组件演示</h2>
              <p className="text-gray-600 mb-6">
                展示不同布局和配置的游戏列表组件
              </p>
            </div>

            {/* 控制面板 */}
            <div className="bg-white rounded-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">控制面板</h3>
              <div className="flex gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    布局方式
                  </label>
                  <select
                    value={listLayout}
                    onChange={(e) => setListLayout(e.target.value as any)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="grid">网格</option>
                    <option value="list">列表</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    卡片尺寸
                  </label>
                  <select
                    value={cardSize}
                    onChange={(e) => setCardSize(e.target.value as any)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={listLayout === 'list'}
                  >
                    <option value="small">小</option>
                    <option value="normal">中</option>
                    <option value="large">大</option>
                  </select>
                </div>
              </div>
            </div>

            {/* 列表演示 */}
            <div className="bg-white rounded-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm p-6">
              <GameListNew
                layout={listLayout}
                cardSize={cardSize}
                showFilters={true}
                showSearch={true}
                onGameClick={handleGameClick}
              />
            </div>
          </div>
        )}

        {/* GameCategories 演示标签 */}
        {activeTab === 'categories' && (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">GameCategories 组件演示</h2>
              <p className="text-gray-600 mb-6">
                展示不同布局的游戏分类组件
              </p>
            </div>

            {/* 控制面板 */}
            <div className="bg-white rounded-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">控制面板</h3>
              <div className="flex gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    布局方式
                  </label>
                  <select
                    value={categoryLayout}
                    onChange={(e) => setCategoryLayout(e.target.value as any)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="horizontal">水平滚动</option>
                    <option value="grid">网格布局</option>
                  </select>
                </div>
              </div>
            </div>

            {/* 分类演示 */}
            <div className="bg-white rounded-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">游戏分类</h3>
              <GameCategoriesNew
                layout={categoryLayout}
                showAllCategories={true}
                onCategoryChange={handleCategoryChange}
              />
            </div>
          </div>
        )}

        {/* 技术信息 */}
        <div className="mt-12 bg-gray-100 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">技术特性</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">新架构优势</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• 统一的类型定义系统</li>
                <li>• 集中的状态管理 (Zustand)</li>
                <li>• 智能缓存和数据获取</li>
                <li>• 完整的兼容性支持</li>
                <li>• 响应式设计和懒加载</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">组件特性</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• GameCard: 多尺寸、收藏、动画</li>
                <li>• GameList: 网格/列表、搜索、分页</li>
                <li>• GameCategories: 水平/网格布局</li>
                <li>• 无限滚动和性能优化</li>
                <li>• 完整的 TypeScript 支持</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
