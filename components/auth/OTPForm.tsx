'use client';

import React, { useState } from 'react';
import { useTheme } from '@/contexts/ThemeContext';
import { getThemeStyle, getThemeGradientStyle, getThemeBgStyle } from '@/utils/themeColors';
import { useThemeStore } from '@/lib/themeStore';

export default function OTPForm({ onSubmit }: { onSubmit?: (otp: string) => void }) {
  const { theme } = useThemeStore();
  const [otp, setOtp] = useState(['', '', '', '']);
  const handleChange = (idx: number, val: string) => {
    if (!/^[0-9]?$/.test(val)) return;
    const next = [...otp];
    next[idx] = val;
    setOtp(next);
    // 自动跳到下一个输入框
    if (val && idx < 3) {
      const nextInput = document.getElementById(`otp-input-${idx + 1}`);
      if (nextInput) (nextInput as HTMLInputElement).focus();
    }
  };
  return (
    <form
      className="flex flex-col gap-6 items-center"
      onSubmit={e => {
        e.preventDefault();
        onSubmit?.(otp.join(''));
      }}
    >
      <div className="flex gap-3 justify-center">
        {otp.map((val, i) => (
          <input
            key={i}
            id={`otp-input-${i}`}
            type="text"
            inputMode="numeric"
            maxLength={1}
            className="w-12 h-12 text-center border-2 rounded-lg text-2xl outline-none focus:border-purple-500"
            style={{ 
              borderColor: getThemeBgStyle(theme, 'bg').backgroundColor
            }}
            value={val}
            onChange={e => handleChange(i, e.target.value)}
          />
        ))}
      </div>
      <button className="text-white rounded-full px-8 py-2 font-bold mt-2" type="submit" style={{ backgroundColor: getThemeBgStyle(theme, 'primary').backgroundColor }}>
        Verify
      </button>
    </form>
  );
} 