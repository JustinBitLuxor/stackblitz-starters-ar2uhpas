"use client";
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Eye, EyeOff, X } from 'lucide-react';
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useLocale } from 'next-intl';
import BrandLogo from '@/components/common/BrandLogo';
import { useAuth } from '@/hooks/useAuth';
import { getRandomGameLink } from '@/utils/gameLinks';
import ForgotPasswordModalEnhanced from '@/components/auth/ForgotPasswordModalEnhanced';

function AuthBanner({ onClose }: { onClose: () => void }) {
  return (
    <div className="relative w-full h-[220px]">
      <Image
        src="/images/auth/WelcomePageNEWMobile.webp"
        alt="Welcome"
        fill
        className="object-cover"
        priority
      />
      <button
        className="absolute right-3 top-3 w-8 h-8 bg-black/60 hover:bg-black/80 rounded-full flex items-center justify-center text-xl font-bold text-white shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] transition backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close"
      >×</button>
    </div>
  );
}

function InputWithClear({
  value,
  onChange,
  placeholder,
  type = "text",
  autoComplete,
  className = "",
  onFocus,
  onBlur,
  ...props
}: {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: string;
  autoComplete?: string;
  className?: string;
  onFocus?: () => void;
  onBlur?: () => void;
  [key: string]: any;
}) {
  return (
    <div className="relative w-full">
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        onFocus={onFocus}
        onBlur={onBlur}
        className={`w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-base focus:outline-none outline-none pr-10 placeholder:text-xs bg-white/70 backdrop-blur-sm ${className}`}
        {...props}
      />
      {value && (
        <button
          type="button"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-lg"
          onClick={() => onChange({ target: { value: "" } } as React.ChangeEvent<HTMLInputElement>)}
          tabIndex={-1}
          aria-label="Clear"
        >×</button>
      )}
    </div>
  );
}

function isValidPHMobile(str: string) {
  const result = /^09\d{9}$/.test(str);
  console.log('Phone validation:', str, result);
  return result;
}
function isValidEmail(str: string) {
  const result = /^[\w-.]+@[\w-]+\.[a-zA-Z]{2,}$/.test(str);
  console.log('Email validation:', str, result);
  return result;
}
function isValidUsername(str: string) {
  return /^[a-zA-Z0-9_]{4,20}$/.test(str);
}

function RegisterForm({ onNext, onSwitch }: { onNext: (account: string) => void; onSwitch: () => void }) {
  const [account, setAccount] = useState("");
  const [agree, setAgree] = useState(true);
  const [showReferral, setShowReferral] = useState(false);
  const [referral, setReferral] = useState("");
  const [showAgreementHint, setShowAgreementHint] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const valid = useMemo(() => {
    // 移除空格后验证
    const cleanedAccount = account.replace(/\s/g, '');
    const isValid = isValidPHMobile(cleanedAccount) || isValidEmail(account);
    console.log('Account:', account, 'Cleaned:', cleanedAccount, 'Valid:', isValid);
    return isValid;
  }, [account]);
  const router = useRouter();
  const locale = useLocale();

  // 获取输入框边框颜色
  const getInputBorderColor = () => {
    if (account.length === 0) return ""; // 默认边框色
    
    const cleanedAccount = account.replace(/\s/g, '');
    const isValidPhone = isValidPHMobile(cleanedAccount);
    const isValidEmailFormat = isValidEmail(account);
    const isValid = isValidPhone || isValidEmailFormat;
    
    let borderColor = "";
    if (isFocused) {
      // 焦点状态
      borderColor = isValid ? "border-green-500" : "border-blue-500";
    } else {
      // 非焦点状态
      borderColor = isValid ? "border-green-500" : "border-gray-300";
    }
    
    console.log('Border color:', {
      account,
      isFocused,
      isValid,
      borderColor
    });
    
    return borderColor;
  };

  // 智能格式化手机号码显示
  const formatPhoneNumber = (value: string) => {
    // 移除所有非数字字符
    const cleaned = value.replace(/\D/g, '');
    
    // 检查是否符合菲律宾手机号格式 (09开头，11位)
    if (cleaned.startsWith('09') && cleaned.length === 11) {
      // 正确的菲律宾格式：0912 345 6789
      return cleaned.replace(/(\d{4})(\d{3})(\d{4})/, '$1 $2 $3');
    }
    
    // 如果用户输入9开头且长度为10位，自动添加0
    if (cleaned.startsWith('9') && cleaned.length === 10) {
      const withZero = '0' + cleaned;
      return withZero.replace(/(\d{4})(\d{3})(\d{4})/, '$1 $2 $3');
    }
    
    // 如果正在输入中且符合部分格式，保持格式化
    if (cleaned.startsWith('09') && cleaned.length <= 11) {
      // 根据输入长度动态格式化
      if (cleaned.length <= 4) {
        return cleaned;
      } else if (cleaned.length <= 7) {
        return cleaned.replace(/(\d{4})(\d{0,3})/, '$1 $2');
      } else {
        return cleaned.replace(/(\d{4})(\d{3})(\d{0,4})/, '$1 $2 $3');
      }
    }
    
    // 如果用户输入9开头且长度小于等于10位，动态格式化
    if (cleaned.startsWith('9') && cleaned.length <= 10) {
      const withZero = '0' + cleaned;
      if (withZero.length <= 4) {
        return withZero;
      } else if (withZero.length <= 7) {
        return withZero.replace(/(\d{4})(\d{0,3})/, '$1 $2');
      } else {
        return withZero.replace(/(\d{4})(\d{3})(\d{0,4})/, '$1 $2 $3');
      }
    }
    
    // 其他情况保持原样（不格式化）
    return value;
  };

  const handleAccountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // 如果是手机号，进行格式化
    if (value.includes('@') || isValidEmail(value)) {
      setAccount(value);
    } else {
      setAccount(formatPhoneNumber(value));
    }
  };
   


  const handleSendCode = () => {
    if (!agree) {
      setShowAgreementHint(true);
    } else {
      onNext(account);
    }
  };

  const handleAgreeToTerms = () => {
    setAgree(true);
    setShowAgreementHint(false);
    onNext(account);
  };
   
  return (
    <form className="flex flex-col gap-4 px-6 py-6" onSubmit={(e: React.FormEvent<HTMLFormElement>) => { 
      e.preventDefault(); 
      handleSendCode();
    }}>
      <h2 
        className="text-2xl font-bold mb-1 bg-gradient-to-r text-transparent bg-clip-text"
        style={{ backgroundImage: 'var(--theme-gradient)' }}
      >
        WELCOME TO KING.PH
      </h2>
      <div className="text-sm text-gray-700 mb-2">Start with your mobile number or email.</div>
      <InputWithClear
        placeholder="Mobile Number or Email"
        value={account}
        onChange={handleAccountChange}
        autoComplete="username"
        className={getInputBorderColor()}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      />
      {/* Referral/Voucher 展开交互+动画 */}
      <div className="overflow-hidden transition-all duration-300" style={{ maxHeight: showReferral ? 140 : 44 }}>
        <button
          type="button"
          className="text-xs underline mb-1"
          style={{ color: 'var(--theme-primary)' }}
          onClick={() => setShowReferral(!showReferral)}
        >
          {showReferral ? "Hide" : "Add"} Referral Code / Voucher
        </button>
        {showReferral && (
          <InputWithClear
            placeholder="Referral Code / Voucher (Optional)"
            value={referral}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setReferral(e.target.value)}
            className="mt-1"
          />
        )}
      </div>
      <label className="flex items-center gap-2 text-xs text-gray-500">
        <input 
          type="checkbox" 
          checked={agree} 
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAgree(e.target.checked)} 
          className=""
          style={{ accentColor: 'var(--theme-primary)' }}
        />
        I agree to the <a href="#" className="underline" style={{ color: 'var(--theme-primary)' }}>Terms of Use</a> and <a href="#" className="underline" style={{ color: 'var(--theme-primary)' }}>Privacy Policy</a>
      </label>
      <button
        className={`rounded-full font-bold text-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] transition px-8 py-3 mt-1 ${valid ? "text-white hover:brightness-110" : "text-white/60"} backdrop-blur-sm`}
        style={valid ? { background: 'var(--theme-gradient)' } : { backgroundColor: 'var(--theme-primary)', opacity: 0.3 }}
        type="submit"
        disabled={!valid}
      >
        Send Code
      </button>

      <div className="text-xs text-gray-400 text-center mt-1">Note: Please do not use public places for gaming.</div>
      
      {showAgreementHint && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 mx-4 max-w-sm w-full">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Agreement Required
              </h3>
              <p className="text-gray-600 mb-6">
                You need to agree to the Terms of Use and Privacy Policy to continue.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowAgreementHint(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAgreeToTerms}
                  className="flex-1 px-4 py-2 rounded-lg text-white font-semibold"
                  style={{ background: 'var(--theme-gradient)' }}
                >
                  I Agree
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </form>
  );
}

function PasswordForm({ onSwitch, onLogin }: { onSwitch: () => void; onLogin: (username: string) => void }) {
  const [account, setAccount] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [agree, setAgree] = useState(true);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const validAccount = useMemo(() => isValidPHMobile(account) || isValidEmail(account) || isValidUsername(account) || account.length > 0, [account]);
  const validPwd = password.length >= 6; // 密码至少6位
  const router = useRouter();
  const locale = useLocale();
   
  return (
    <form className="flex flex-col gap-4 px-6 py-6" onSubmit={(e: React.FormEvent<HTMLFormElement>) => { 
      e.preventDefault(); 
      if (agree && validAccount && validPwd) {
        onLogin(account);
      }
    }}>
      <h2 
        className="text-2xl font-bold mb-1 bg-gradient-to-r text-transparent bg-clip-text"
        style={{ backgroundImage: 'var(--theme-gradient)' }}
      >
        WELCOME TO KING.PH
      </h2>
      <div className="text-sm text-gray-700 mb-2">Login with your mobile number, email or username.</div>
      <InputWithClear
        placeholder="Mobile Number / Email / Username"
        value={account}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAccount(e.target.value)}
        autoComplete="username"
      />
      <div className="relative w-full">
        <input
          type={showPwd ? "text" : "password"}
          value={password}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
          placeholder="Password (Any password for demo)"
          autoComplete="current-password"
          className={`w-full px-4 py-3 border-2 rounded-lg text-base focus:outline-none pr-16 placeholder:text-xs bg-white/70 backdrop-blur-sm ${
            password.length === 0 
              ? "border-gray-200 focus:ring-2 focus:ring-[var(--theme-primary)] focus:border-[var(--theme-primary)]" 
              : validPwd 
                ? "border-green-500 focus:ring-2 focus:ring-green-500 focus:border-green-500" 
                : "border-red-500 focus:ring-2 focus:ring-red-500 focus:border-red-500"
          }`}
        />
        {password && (
          <button
            type="button"
            className="absolute right-10 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-lg"
            onClick={() => setPassword("")}
            tabIndex={-1}
            aria-label="Clear"
          >×</button>
        )}
        <button
          type="button"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-lg"
          onClick={() => setShowPwd(v => !v)}
          tabIndex={-1}
          aria-label={showPwd ? "Hide password" : "Show password"}
        >
          {showPwd ? (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
          ) : (
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7a9.956 9.956 0 012.223-3.592M6.7 6.7A9.956 9.956 0 0112 5c4.478 0 8.268 2.943 9.542 7a9.97 9.97 0 01-4.304 5.043M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path d="M3 3l18 18" /></svg>
          )}
        </button>
      </div>
      <div className="flex justify-end -mt-2">
        <button 
          type="button" 
          className="text-xs underline text-blue-600 hover:text-blue-700"
          onClick={() => setShowForgotPassword(true)}
        >
          Forgot password?
        </button>
      </div>
      <label className="flex items-center gap-2 text-xs text-gray-500">
        <input 
          type="checkbox" 
          checked={agree} 
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAgree(e.target.checked)} 
          className=""
          style={{ accentColor: 'var(--theme-primary)' }}
        />
        I agree to the <a href="#" className="underline" style={{ color: 'var(--theme-primary)' }}>Terms of Use</a> and <a href="#" className="underline" style={{ color: 'var(--theme-primary)' }}>Privacy Policy</a>
      </label>
      <button
        className={`rounded-full font-bold text-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] transition px-8 py-3 mt-1 ${validAccount && validPwd && agree ? "text-white hover:brightness-110" : "text-white/60"} backdrop-blur-sm`}
        style={validAccount && validPwd && agree ? { background: 'var(--theme-gradient)' } : { backgroundColor: 'var(--theme-primary)', opacity: 0.3 }}
        type="submit"
        disabled={!validAccount || !validPwd || !agree}
      >
        Login
      </button>

      <div className="text-xs text-gray-400 text-center mt-1">Note: Please do not use public places for gaming.</div>
      
      {/* Forgot Password Modal */}
      <ForgotPasswordModalEnhanced 
        isOpen={showForgotPassword} 
        onClose={() => setShowForgotPassword(false)} 
      />
    </form>
  );
}

function OTPForm({ account, onBack, onLogin }: { account: string; onBack: () => void; onLogin: (username: string) => void }) {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [countdown, setCountdown] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [currentFocus, setCurrentFocus] = useState(0);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const router = useRouter();
  const locale = useLocale();

  useEffect(() => {
    // 初始化输入框引用数组
    inputRefs.current = inputRefs.current.slice(0, 4);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleBackToRegister = () => {
    onBack();
  };

  const handleResend = () => {
    if (canResend) {
      setCountdown(30);
      setCanResend(false);
      // 这里可以添加重新发送验证码的逻辑
    }
  };

  const handleOTPChange = (index: number, value: string) => {
    if (value.length > 1) {
      value = value.slice(0, 1);
    }

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // 自动跳转到下一个输入框
    if (value && index < 3) {
      setCurrentFocus(index + 1);
      inputRefs.current[index + 1]?.focus();
    }

    // 如果所有输入框都填满了，自动提交
    if (newOtp.every(digit => digit !== "") && index === 3) {
      handleSubmit(newOtp.join(""));
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      // 如果当前输入框为空且按退格键，跳转到上一个输入框
      setCurrentFocus(index - 1);
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = (code: string) => {
    // 验证码验证逻辑
    if (code === "8888") {
      // 验证成功，执行登录
      onLogin(account);
    } else {
      // 验证失败，清空输入框并显示错误提示
      setOtp(["", "", "", ""]);
      setCurrentFocus(0);
      inputRefs.current[0]?.focus();
      // 可以添加错误提示，比如 toast 或者状态管理
      alert("Invalid verification code. Please try again.");
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 4);
    const digits = pastedData.split("").slice(0, 4);
    
    const newOtp = [...otp];
    digits.forEach((digit, index) => {
      if (index < 4 && /^\d$/.test(digit)) {
        newOtp[index] = digit;
      }
    });
    
    setOtp(newOtp);
    
    // 如果粘贴的验证码完整，自动提交
    if (digits.length === 4 && digits.every(digit => /^\d$/.test(digit))) {
      handleSubmit(digits.join(""));
    }
  };

  return (
    <form className="flex flex-col gap-4 px-6 py-6" onSubmit={(e) => e.preventDefault()}>
      {/* Logo/品牌名 */}
      <div className="flex justify-center mb-4">
        <BrandLogo size="lg" />
      </div>

      <h2 
        className="text-2xl font-bold mb-1 bg-gradient-to-r text-transparent bg-clip-text"
        style={{ backgroundImage: 'var(--theme-gradient)' }}
      >
        Verify Your Mobile
      </h2>
      <div className="text-sm text-gray-700 mb-4">
        Code sent to: {account.replace(/\s/g, '').replace(/^09/, '9').replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3')}
      </div>
      
      <div className="flex gap-3 mb-6" onPaste={handlePaste}>
        {otp.map((digit, index) => (
          <div key={index} className="relative">
            <OTPInput
              ref={(el: HTMLInputElement | null) => (inputRefs.current[index] = el)}
              value={digit}
              onChange={(e) => handleOTPChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onFocus={() => setCurrentFocus(index)}
              isActive={currentFocus === index}
              className={`${currentFocus === index ? "border-blue-500" : ""}`}
            />
            {currentFocus === index && !digit && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="text-blue-500 text-xl animate-pulse font-bold">*</span>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="flex justify-between items-center">
        <button className="text-xs underline text-blue-600 hover:text-blue-700" type="button" onClick={handleBackToRegister}>← Back</button>
        
        <button 
          type="button" 
          className={`text-xs ${canResend ? 'text-red-500 hover:text-red-600' : 'text-gray-400'}`}
          onClick={handleResend}
          disabled={!canResend}
        >
          {canResend ? "Resend Code" : `Resend in ${countdown}s`}
        </button>
      </div>
    </form>
  );
}

// OTP 专用输入框组件
function OTPInput({
  value,
  onChange,
  onKeyDown,
  className = "",
  isActive = false,
  ...props
}: {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  className?: string;
  isActive?: boolean;
  [key: string]: any;
}) {
  return (
    <input
      type="text"
      value={value}
      onChange={onChange}
      onKeyDown={onKeyDown}
      className={`w-14 h-14 text-center border-2 border-gray-200 rounded-lg text-xl outline-none bg-white/70 backdrop-blur-sm focus:border-blue-500 ${className}`}
      maxLength={1}
      {...props}
    />
  );
}

export default function AuthPage() {
  const router = useRouter();
  const locale = useLocale();
  const searchParams = useSearchParams();
  const [account, setAccount] = useState("");
  const [showOTPVerification, setShowOTPVerification] = useState(false);
  const { login } = useAuth();

  // 禁止页面滚动
  useEffect(() => {
    document.body.classList.add("overflow-hidden");
    return () => document.body.classList.remove("overflow-hidden");
  }, []);

  // 获取当前模式
  const currentMode = searchParams.get("mode");

  const handleLogin = async (username: string) => {
    try {
      console.log('🔐 Attempting login with username:', username);
      
      // 使用新的 VIP 系统进行登录
      // 确保用户名不为空，否则使用默认值
      const loginUsername = username && username.trim() ? username.trim() : 'demo';
      
      // 使用新的 Auth 系统 API
      await login({ username: loginUsername, password: "demo" });
      console.log('🔐 Login successful');
      
      // 如果没有抛出错误，说明登录成功
      console.log('🔐 Login successful, handling redirect...');
      
      // 检查是否有保存的返回地址
      const redirectUrl = sessionStorage.getItem('redirectAfterLogin');
      if (redirectUrl) {
        console.log('🔐 Redirecting to saved URL:', redirectUrl);
        // 清除保存的地址
        sessionStorage.removeItem('redirectAfterLogin');
        
        // 检查是否是从榜单页面跳转过来的
        if (redirectUrl.includes('/leaderboard')) {
          // 从榜单页面来的，跳转到游戏页面
          router.push(`/${locale}/game`);
        } else {
          // 其他页面，直接返回
          router.push(redirectUrl);
        }
      } else {
        console.log('🔐 Redirecting to home page');
        // 没有保存的地址，跳转到首页
        router.push(`/${locale}/`);
      }
    } catch (error) {
      console.error("🔐 Login error:", error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      alert(`登录失败: ${errorMessage}\n\n提示：演示环境请输入任意用户名，密码会自动处理。`);
    }
  };

  const handleNextToOTP = (acc: string) => {
    setAccount(acc);
    if (currentMode === "otp") {
      // 如果在 OTP 模式下，显示验证码输入页面
      setShowOTPVerification(true);
    } else {
      // 如果在其他模式下，跳转到 OTP 路由
      router.push(`/${locale}/auth?mode=otp`);
    }
  };

  const handleBackToOTPInput = () => {
    setShowOTPVerification(false);
  };

  return (
    <div className="h-screen w-full bg-white flex flex-col overflow-hidden">
      <AuthBanner onClose={() => router.push(`/${locale}/`)} />
      
      {/* Mode Tabs - 优雅的标签页切换 */}
      <div className="px-6 pt-4 pb-2">
        <div className="flex bg-gray-100 rounded-xl p-1.5">
          <button
            onClick={() => router.push(`/${locale}/auth?mode=otp`)}
            className={`flex-1 py-3 px-4 rounded-lg text-sm font-semibold transition-all duration-200 ${
              (currentMode === "otp" || !currentMode) 
                ? 'bg-white text-purple-600 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            OTP Login
          </button>
          <button
            onClick={() => router.push(`/${locale}/auth?mode=password`)}
            className={`flex-1 py-3 px-4 rounded-lg text-sm font-semibold transition-all duration-200 ${
              currentMode === "password" 
                ? 'bg-white text-purple-600 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm' 
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Password Login
          </button>
        </div>
      </div>
      
      <div className="flex-1 flex flex-col overflow-y-auto">
        {currentMode === "password" ? (
          <PasswordForm onSwitch={() => {}} onLogin={handleLogin} />
        ) : currentMode === "otp" ? (
          showOTPVerification ? (
            <OTPForm account={account} onBack={handleBackToOTPInput} onLogin={handleLogin} />
          ) : (
            <RegisterForm onNext={handleNextToOTP} onSwitch={() => {}} />
          )
        ) : (
          // 任何其他模式都默认显示 OTP 模式的注册页面
          <RegisterForm onNext={handleNextToOTP} onSwitch={() => {}} />
        )}
      </div>
    </div>
  );
}
