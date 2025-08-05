'use client';

import React, { useState } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { getThemeStyle, getThemeGradientStyle, getThemeBgStyle } from '@/utils/themeColors';
import { useThemeStore } from '@/lib/themeStore';

export default function PasswordForm({ onSubmit }: { onSubmit?: (data: { account: string; password: string }) => void }) {
  const { theme } = useThemeStore();
  const [account, setAccount] = useState('');
  const [password, setPassword] = useState('');
  return (
    <form
      className="flex flex-col gap-4 items-center"
      onSubmit={e => {
        e.preventDefault();
        onSubmit?.({ account, password });
      }}
    >
      <input
        type="text"
        placeholder="Mobile Number or Email"
        className="w-64 px-4 py-2 border-2 border-gray-300 rounded-lg text-base focus:border-purple-500 focus:outline-none"
        value={account}
        onChange={e => setAccount(e.target.value)}
        autoComplete="username"
      />
      <input
        type="password"
        placeholder="Password"
        className="w-64 px-4 py-2 border-2 border-gray-300 rounded-lg text-base focus:border-purple-500 focus:outline-none"
        value={password}
        onChange={e => setPassword(e.target.value)}
        autoComplete="current-password"
      />
      <button className="bg-purple-600 text-white rounded-full px-8 py-2 font-bold mt-2 w-64 hover:bg-purple-700 transition-colors" type="submit">
        Login
      </button>
    </form>
  );
} 