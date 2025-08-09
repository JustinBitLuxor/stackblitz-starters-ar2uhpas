'use client';

import React, { useEffect, useState } from 'react';
import { useGame, useGameStoreRaw } from '@/hooks/useGame';
import { Loader2, Heart, Search, Filter, Grid, List } from 'lucide-react';

export default function GameTestPage() {
  const [activeTab, setActiveTab] = useState<'overview' | 'games' | 'details' | 'search'>('overview');
  const [selectedGameId, setSelectedGameId] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchResults, setSearchResults] = useState<any[]>([]);

  // 使用兼容性 Hook
  const gameHook = useGame();
  const {
    games,
    gameData,
    categories,
    providers,
    stats,
    isLoading,
    error,
    favoriteGames,
    recentGames,
    getGameById,
    searchGames,
    toggleFavorite,
    isGameFavorited
  } = gameHook;

  // 使用原始 Store（用于测试新功能）
  const gameStore = useGameStoreRaw();

  // 测试搜索功能
  const handleSearch = async () => {
    if (searchQuery.trim()) {
      const results = await searchGames(searchQuery);
      setSearchResults(results);
    }
  };

  // 测试游戏详情获取
  const handleGetGameDetails = async () => {
    if (selectedGameId) {
      const details = await getGameById(selectedGameId);
      console.log('Game Details:', details);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-6xl mx-auto">
        {/* 页面标题 */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Game System Test Page</h1>
          <p className="text-gray-600">测试新的标准化 Game 系统功能</p>
        </div>

        {/* 错误显示 */}
        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-800">错误: {error}</p>
          </div>
        )}

        {/* 标签导航 */}
        <div className="mb-6 border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {['overview', 'games', 'details', 'search'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`py-2 px-1 border-b-2 font-medium text-sm capitalize ${
                  activeTab === tab
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>

        {/* 概览标签 */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* 统计信息 */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white p-6 rounded-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]">
                <h3 className="text-sm font-medium text-gray-500">总游戏数</h3>
                <p className="text-2xl font-bold text-gray-900">{stats?.totalGames || games.length}</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]">
                <h3 className="text-sm font-medium text-gray-500">游戏分类</h3>
                <p className="text-2xl font-bold text-gray-900">{categories.length}</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]">
                <h3 className="text-sm font-medium text-gray-500">游戏提供商</h3>
                <p className="text-2xl font-bold text-gray-900">{providers.length}</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]">
                <h3 className="text-sm font-medium text-gray-500">收藏游戏</h3>
                <p className="text-2xl font-bold text-gray-900">{favoriteGames.length}</p>
              </div>
            </div>

            {/* 分类列表 */}
            <div className="bg-white p-6 rounded-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]">
              <h3 className="text-lg font-medium text-gray-900 mb-4">游戏分类</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {categories.map((category) => (
                  <div
                    key={category.id}
                    className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                    onClick={() => gameStore.setActiveCategory(category.id)}
                  >
                    <div className="font-medium text-gray-900">{category.displayName}</div>
                    <div className="text-sm text-gray-500">{category.gameCount} 游戏</div>
                  </div>
                ))}
              </div>
            </div>

            {/* 提供商列表 */}
            <div className="bg-white p-6 rounded-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]">
              <h3 className="text-lg font-medium text-gray-900 mb-4">游戏提供商</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {providers.slice(0, 6).map((provider) => (
                  <div
                    key={provider.id}
                    className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
                    onClick={() => gameStore.setActiveProvider(provider.name)}
                  >
                    <div className="font-medium text-gray-900">{provider.displayName}</div>
                    <div className="text-sm text-gray-500">{provider.gameCount} 游戏</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 游戏列表标签 */}
        {activeTab === 'games' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium text-gray-900">
                游戏列表 ({games.length} 个游戏)
              </h3>
              {isLoading && (
                <Loader2 className="w-5 h-5 animate-spin text-blue-500" />
              )}
            </div>

            {/* 游戏网格 */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {games.slice(0, 24).map((game) => (
                <div key={game.id} className="bg-white rounded-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] transition-shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]">
                  <div className="aspect-[3/4] bg-gray-200 rounded-t-lg relative overflow-hidden">
                    <img
                      src={game.cover}
                      alt={game.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/images/game-placeholder.jpg';
                      }}
                    />
                    <button
                      onClick={() => toggleFavorite(game.id)}
                      className={`absolute top-2 right-2 p-1 rounded-full ${
                        isGameFavorited(game.id)
                          ? 'bg-red-500 text-white'
                          : 'bg-white/80 text-gray-600 hover:bg-red-500 hover:text-white'
                      } transition-colors`}
                    >
                      <Heart className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="p-3">
                    <h4 className="font-medium text-gray-900 text-sm truncate">{game.name}</h4>
                    <p className="text-xs text-gray-500 truncate">{game.providerName}</p>
                    <div className="mt-1">
                      <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                        {game.category}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 加载更多按钮 */}
            {gameStore.hasMore && (
              <div className="text-center">
                <button
                  onClick={() => gameStore.loadMoreGames()}
                  disabled={isLoading}
                  className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? '加载中...' : '加载更多'}
                </button>
              </div>
            )}
          </div>
        )}

        {/* 游戏详情标签 */}
        {activeTab === 'details' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                选择游戏ID测试详情获取:
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={selectedGameId}
                  onChange={(e) => setSelectedGameId(e.target.value)}
                  placeholder="输入游戏ID (例如: game_1)"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  onClick={handleGetGameDetails}
                  disabled={!selectedGameId || isLoading}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50"
                >
                  获取详情
                </button>
              </div>
            </div>

            {/* 游戏详情显示 */}
            {selectedGameId && gameStore.gameDetails[selectedGameId] && (
              <div className="bg-white p-6 rounded-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]">
                <h3 className="text-lg font-medium text-gray-900 mb-4">游戏详情</h3>
                <pre className="bg-gray-50 p-4 rounded-lg overflow-auto text-sm">
                  {JSON.stringify(gameStore.gameDetails[selectedGameId], null, 2)}
                </pre>
              </div>
            )}
          </div>
        )}

        {/* 搜索标签 */}
        {activeTab === 'search' && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                搜索游戏:
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="输入游戏名称或提供商"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
                <button
                  onClick={handleSearch}
                  disabled={!searchQuery.trim() || isLoading}
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 flex items-center gap-2"
                >
                  <Search className="w-4 h-4" />
                  搜索
                </button>
              </div>
            </div>

            {/* 搜索结果 */}
            {searchResults.length > 0 && (
              <div className="bg-white p-6 rounded-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  搜索结果 ({searchResults.length} 个结果)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {searchResults.map((game) => (
                    <div key={game.id} className="p-4 border border-gray-200 rounded-lg">
                      <h4 className="font-medium text-gray-900">{game.name}</h4>
                      <p className="text-sm text-gray-500">{game.providerName}</p>
                      <span className="inline-block mt-2 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                        {game.category}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 调试信息 */}
        <div className="mt-8 bg-gray-100 p-4 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">调试信息</h4>
          <div className="text-sm text-gray-600 space-y-1">
            <p>当前活跃分类: {gameStore.activeCategory || '无'}</p>
            <p>当前活跃提供商: {gameStore.activeProvider || '无'}</p>
            <p>搜索查询: {gameStore.searchQuery || '无'}</p>
            <p>排序方式: {gameStore.sortBy} ({gameStore.sortOrder})</p>
            <p>当前页: {gameStore.currentPage}</p>
            <p>是否有更多: {gameStore.hasMore ? '是' : '否'}</p>
            <p>加载状态: {isLoading ? '加载中' : '空闲'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
