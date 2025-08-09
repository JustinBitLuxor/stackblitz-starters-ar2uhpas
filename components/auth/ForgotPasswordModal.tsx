'use client';

import React, { useState, useRef, useEffect } from 'react';
import { X, Mail, ArrowLeft, Check } from 'lucide-react';
import { useTheme } from '@/theme/ThemeProvider';
import { 
  apiSendResetCode, 
  apiVerifyResetCode, 
  apiResetPassword,
  type ForgotPasswordRequest,
  type VerifyResetCodeRequest,
  type ResetPasswordRequest
} from '@/lib/authMock';

interface ForgotPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type Step = 'email' | 'verification' | 'newPassword' | 'success';

export default function ForgotPasswordModal({ isOpen, onClose }: ForgotPasswordModalProps) {
  const { theme } = useTheme();
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [countdown, setCountdown] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [resetToken, setResetToken] = useState('');
  
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // 重置状态
  const resetState = () => {
    setStep('email');
    setEmail('');
    setOtp(['', '', '', '', '', '']);
    setNewPassword('');
    setConfirmPassword('');
    setCountdown(0);
    setError('');
    setResetToken('');
  };

  // 关闭模态框
  const handleClose = () => {
    resetState();
    onClose();
  };

  // 倒计时效果
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  // 发送验证码
  const handleSendCode = async () => {
    if (!email) {
      setError('Please enter your email address');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await apiSendResetCode({ email });
      
      if (response.success) {
        setStep('verification');
        setCountdown(60);
      } else {
        setError(response.message);
      }
    } catch (error) {
      setError('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // 重新发送验证码
  const handleResendCode = async () => {
    if (countdown > 0) return;
    
    setIsLoading(true);
    setError('');
    
    try {
      const response = await apiSendResetCode({ email });
      
      if (response.success) {
        setCountdown(60);
      } else {
        setError(response.message);
      }
    } catch (error) {
      setError('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // 验证码输入处理
  const handleOTPChange = (index: number, value: string) => {
    if (value.length > 1) value = value.slice(0, 1);
    if (value && !/^\d$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // 自动跳转到下一个输入框
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // 如果所有输入框都填满了，自动验证
    if (newOtp.every(digit => digit !== '') && index === 5) {
      setTimeout(() => handleVerifyCode(newOtp.join('')), 100);
    }
  };

  // 验证码键盘处理
  const handleOTPKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  // 验证验证码
  const handleVerifyCode = async (code?: string) => {
    const verificationCode = code || otp.join('');
    if (verificationCode.length !== 6) {
      setError('Please enter the complete verification code');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await apiVerifyResetCode({ 
        email, 
        code: verificationCode 
      });
      
      if (response.success && response.resetToken) {
        setResetToken(response.resetToken);
        setStep('newPassword');
      } else {
        setError(response.message);
        setOtp(['', '', '', '', '', '']);
        inputRefs.current[0]?.focus();
      }
    } catch (error) {
      setError('Network error. Please try again.');
      setOtp(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    } finally {
      setIsLoading(false);
    }
  };

  // 重置密码
  const handleResetPassword = async () => {
    if (!newPassword || !confirmPassword) {
      setError('Please fill in both password fields');
      return;
    }

    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (!resetToken) {
      setError('Invalid session. Please start over.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await apiResetPassword({
        email,
        resetToken,
        newPassword
      });
      
      if (response.success) {
        setStep('success');
      } else {
        setError(response.message);
      }
    } catch (error) {
      setError('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // 返回上一步
  const handleBack = () => {
    setError('');
    if (step === 'verification') {
      setStep('email');
    } else if (step === 'newPassword') {
      setStep('verification');
    }
  };

  if (!isOpen) return null;

  const isDark = theme === 'dark';

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className={`relative w-full max-w-md rounded-2xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl ${
        isDark ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
      }`}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            {(step === 'verification' || step === 'newPassword') && (
              <button
                onClick={handleBack}
                className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <h2 className="text-xl font-semibold">
              {step === 'email' && 'Forgot Password'}
              {step === 'verification' && 'Enter Verification Code'}
              {step === 'newPassword' && 'Set New Password'}
              {step === 'success' && 'Password Reset Successful'}
            </h2>
          </div>
          <button
            onClick={handleClose}
            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Email Step */}
          {step === 'email' && (
            <div className="space-y-4">
              <div className="text-center mb-6">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${
                  isDark ? 'bg-blue-900/30' : 'bg-blue-50'
                }`}>
                  <Mail className="w-8 h-8 text-blue-600" />
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  Enter your email address and we'll send you a verification code to reset your password.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className={`w-full px-4 py-3 rounded-xl border-2 transition-colors ${
                    isDark 
                      ? 'bg-gray-700 border-gray-600 focus:border-blue-500 text-white placeholder-gray-400' 
                      : 'bg-gray-50 border-gray-200 focus:border-blue-500 text-gray-900 placeholder-gray-500'
                  } focus:outline-none`}
                  autoComplete="email"
                />
              </div>

              {error && (
                <p className="text-red-500 text-sm text-center">{error}</p>
              )}

              <button
                onClick={handleSendCode}
                disabled={isLoading}
                className={`w-full py-3 px-4 rounded-xl font-semibold transition-all ${
                  isLoading
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 text-white shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-xl'
                }`}
              >
                {isLoading ? 'Sending...' : 'Send Verification Code'}
              </button>
            </div>
          )}

          {/* Verification Step */}
          {step === 'verification' && (
            <div className="space-y-6">
              <div className="text-center">
                <p className="text-gray-600 dark:text-gray-300 mb-2">
                  We've sent a 6-digit verification code to:
                </p>
                <p className="font-semibold text-blue-600">{email}</p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-3 text-center">
                  Enter Verification Code
                </label>
                <div className="flex justify-center gap-2">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => inputRefs.current[index] = el}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOTPChange(index, e.target.value)}
                      onKeyDown={(e) => handleOTPKeyDown(index, e)}
                      className={`w-12 h-12 text-center text-xl font-bold rounded-xl border-2 transition-colors ${
                        isDark
                          ? 'bg-gray-700 border-gray-600 focus:border-blue-500 text-white'
                          : 'bg-gray-50 border-gray-200 focus:border-blue-500 text-gray-900'
                      } focus:outline-none`}
                    />
                  ))}
                </div>
              </div>

              {error && (
                <p className="text-red-500 text-sm text-center">{error}</p>
              )}

              <div className="text-center">
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                  Didn't receive the code?
                </p>
                <button
                  onClick={handleResendCode}
                  disabled={countdown > 0 || isLoading}
                  className={`text-sm font-semibold ${
                    countdown > 0 || isLoading
                      ? 'text-gray-400 cursor-not-allowed'
                      : 'text-blue-600 hover:text-blue-700'
                  } transition-colors`}
                >
                  {countdown > 0 ? `Resend in ${countdown}s` : 'Resend Code'}
                </button>
              </div>

              <button
                onClick={() => handleVerifyCode()}
                disabled={isLoading || otp.some(digit => !digit)}
                className={`w-full py-3 px-4 rounded-xl font-semibold transition-all ${
                  isLoading || otp.some(digit => !digit)
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 text-white shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-xl'
                }`}
              >
                {isLoading ? 'Verifying...' : 'Verify Code'}
              </button>
            </div>
          )}

          {/* New Password Step */}
          {step === 'newPassword' && (
            <div className="space-y-4">
              <div className="text-center mb-6">
                <p className="text-gray-600 dark:text-gray-300">
                  Create a new password for your account.
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">New Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                  className={`w-full px-4 py-3 rounded-xl border-2 transition-colors ${
                    isDark 
                      ? 'bg-gray-700 border-gray-600 focus:border-blue-500 text-white placeholder-gray-400' 
                      : 'bg-gray-50 border-gray-200 focus:border-blue-500 text-gray-900 placeholder-gray-500'
                  } focus:outline-none`}
                  autoComplete="new-password"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Confirm Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  className={`w-full px-4 py-3 rounded-xl border-2 transition-colors ${
                    isDark 
                      ? 'bg-gray-700 border-gray-600 focus:border-blue-500 text-white placeholder-gray-400' 
                      : 'bg-gray-50 border-gray-200 focus:border-blue-500 text-gray-900 placeholder-gray-500'
                  } focus:outline-none`}
                  autoComplete="new-password"
                />
              </div>

              <div className="text-xs text-gray-500 dark:text-gray-400">
                Password must be at least 6 characters long
              </div>

              {error && (
                <p className="text-red-500 text-sm text-center">{error}</p>
              )}

              <button
                onClick={handleResetPassword}
                disabled={isLoading}
                className={`w-full py-3 px-4 rounded-xl font-semibold transition-all ${
                  isLoading
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 text-white shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-xl'
                }`}
              >
                {isLoading ? 'Updating...' : 'Update Password'}
              </button>
            </div>
          )}

          {/* Success Step */}
          {step === 'success' && (
            <div className="text-center space-y-6">
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${
                isDark ? 'bg-green-900/30' : 'bg-green-50'
              }`}>
                <Check className="w-8 h-8 text-green-600" />
              </div>
              
              <div>
                <h3 className="text-xl font-semibold mb-2">Password Reset Successful!</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Your password has been successfully updated. You can now login with your new password.
                </p>
              </div>

              <button
                onClick={handleClose}
                className="w-full py-3 px-4 rounded-xl font-semibold bg-green-600 hover:bg-green-700 text-white shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-xl transition-all"
              >
                Continue to Login
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
