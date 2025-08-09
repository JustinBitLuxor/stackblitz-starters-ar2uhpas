'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { X, Mail, Phone, ArrowLeft, Check, MessageSquare, Eye, EyeOff } from 'lucide-react';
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

type RecoveryMethod = 'email' | 'phone';
type Step = 'method' | 'contact' | 'verification' | 'newPassword' | 'success';

export default function ForgotPasswordModalEnhanced({ isOpen, onClose }: ForgotPasswordModalProps) {
  const { theme } = useTheme();
  const [step, setStep] = useState<Step>('method');
  const [recoveryMethod, setRecoveryMethod] = useState<RecoveryMethod>('email');
  const [contact, setContact] = useState(''); // 邮箱或手机号
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [countdown, setCountdown] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [shouldRenderButtons, setShouldRenderButtons] = useState(false);
  
  // 简单的切换函数
  const togglePassword = useCallback(() => {
    setShowPassword(prev => !prev);
  }, []);
  
  // 延迟渲染按钮，避免首次渲染问题
  useEffect(() => {
    if (step === 'newPassword' && isOpen) {
      const timer = setTimeout(() => {
        setShouldRenderButtons(true);
      }, 50); // 50ms延迟
      return () => clearTimeout(timer);
    } else {
      setShouldRenderButtons(false);
    }
  }, [step, isOpen]);
  
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // 重置状态
  const resetState = () => {
    setStep('method');
    setRecoveryMethod('email');
    setContact('');
    setOtp(['', '', '', '', '', '']);
    setNewPassword('');
    setConfirmPassword('');
    setCountdown(0);
    setError('');
    setResetToken('');
    setIsFocused(false);
    setShowPassword(false);
    setShouldRenderButtons(false);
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

  // 菲律宾手机号验证（参考OTP模式）
  const isValidPHMobile = (str: string) => {
    const cleaned = str.replace(/\s/g, '');
    return /^09\d{9}$/.test(cleaned);
  };

  // 邮箱验证（参考OTP模式）
  const isValidEmail = (str: string) => {
    return /^[\w-.]+@[\w-]+\.[a-zA-Z]{2,}$/.test(str);
  };

  // 手机号格式化（参考OTP模式，增加长度限制）
  const formatPhoneNumber = (value: string) => {
    // 移除所有非数字字符
    const cleaned = value.replace(/\D/g, '');
    
    // 如果输入包含@符号，不进行格式化
    if (value.includes('@')) {
      return value;
    }
    
    // 长度限制：最多13位数字（+639xxxxxxxxx）
    if (cleaned.length > 13) {
      return formatPhoneNumber(cleaned.substring(0, 13));
    }
    
    // 如果以63开头，转换为09格式（限制最多12位：63xxxxxxxxxx）
    if (cleaned.startsWith('63')) {
      if (cleaned.length > 12) {
        return formatPhoneNumber(cleaned.substring(0, 12));
      }
      if (cleaned.length >= 12) {
        const phoneNumber = '0' + cleaned.substring(2);
        return phoneNumber.replace(/(\d{4})(\d{3})(\d{4})/, '$1 $2 $3');
      }
    }
    
    // 如果以09开头（限制最多11位：09xxxxxxxxx）
    if (cleaned.startsWith('09')) {
      if (cleaned.length > 11) {
        return formatPhoneNumber(cleaned.substring(0, 11));
      }
      if (cleaned.length === 11) {
        return cleaned.replace(/(\d{4})(\d{3})(\d{4})/, '$1 $2 $3');
      }
      // 正在输入中的格式化
      if (cleaned.length <= 4) {
        return cleaned;
      } else if (cleaned.length <= 7) {
        return cleaned.replace(/(\d{4})(\d{0,3})/, '$1 $2');
      } else {
        return cleaned.replace(/(\d{4})(\d{3})(\d{0,4})/, '$1 $2 $3');
      }
    }
    
    // 如果用户输入9开头（限制最多10位，转换为09格式）
    if (cleaned.startsWith('9')) {
      if (cleaned.length > 10) {
        return formatPhoneNumber(cleaned.substring(0, 10));
      }
      const withZero = '0' + cleaned;
      if (withZero.length <= 4) {
        return withZero;
      } else if (withZero.length <= 7) {
        return withZero.replace(/(\d{4})(\d{0,3})/, '$1 $2');
      } else {
        return withZero.replace(/(\d{4})(\d{3})(\d{0,4})/, '$1 $2 $3');
      }
    }
    
    // 其他情况：限制最多11位
    if (cleaned.length > 11) {
      return cleaned.substring(0, 11);
    }
    
    return value;
  };

  // 智能检测输入类型并自动切换模式
  const detectInputType = (input: string): RecoveryMethod => {
    const cleaned = input.replace(/\s/g, '');
    
    // 如果包含@符号或符合邮箱格式，认为是邮箱
    if (input.includes('@') || isValidEmail(input)) {
      return 'email';
    }
    
    // 如果符合菲律宾手机号格式，认为是手机
    if (isValidPHMobile(cleaned) || 
        cleaned.startsWith('09') || 
        cleaned.startsWith('9') ||
        cleaned.startsWith('63')) {
      return 'phone';
    }
    
    // 默认根据当前选择的方式
    return recoveryMethod;
  };

  // 验证联系方式格式
  const validateContact = (contact: string, method: RecoveryMethod) => {
    if (method === 'email') {
      return isValidEmail(contact);
    } else {
      const cleaned = contact.replace(/\s/g, '');
      return isValidPHMobile(cleaned);
    }
  };

  // 密码强度验证：8-32位，必须包含字母、数字、大写字母、特殊字符
  const validatePassword = (password: string) => {
    if (password.length < 8 || password.length > 32) {
      return {
        isValid: false,
        message: 'Password must be 8-32 characters long'
      };
    }
    
    const hasLetter = /[a-zA-Z]/.test(password);
    const hasNumber = /\d/.test(password);
    const hasUppercase = /[A-Z]/.test(password);
    const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
    
    if (!hasLetter) {
      return {
        isValid: false,
        message: 'Password must contain at least one letter'
      };
    }
    
    if (!hasNumber) {
      return {
        isValid: false,
        message: 'Password must contain at least one number'
      };
    }
    
    if (!hasUppercase) {
      return {
        isValid: false,
        message: 'Password must contain at least one uppercase letter'
      };
    }
    
    if (!hasSpecialChar) {
      return {
        isValid: false,
        message: 'Password must contain at least one special character'
      };
    }
    
    return {
      isValid: true,
      message: 'Password is strong'
    };
  };

  // 密码强度指示器
  const getPasswordStrength = (password: string) => {
    const validation = validatePassword(password);
    
    if (password.length === 0) return { strength: 0, color: 'gray', text: '' };
    if (password.length < 8) return { strength: 1, color: 'red', text: 'Too short' };
    
    let score = 0;
    if (/[a-zA-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) score++;
    
    if (score === 4 && password.length >= 8) {
      return { strength: 4, color: 'green', text: 'Strong' };
    } else if (score >= 3) {
      return { strength: 3, color: 'yellow', text: 'Medium' };
    } else {
      return { strength: 2, color: 'red', text: 'Weak' };
    }
  };

  // 格式化手机号显示
  const formatPhoneForDisplay = (phone: string) => {
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.startsWith('63')) {
      return `+${cleaned}`;
    } else if (cleaned.startsWith('09')) {
      return `+63${cleaned.substring(1)}`;
    } else if (cleaned.startsWith('9')) {
      return `+63${cleaned}`;
    }
    return phone;
  };

  // 选择找回方式
  const handleMethodSelect = (method: RecoveryMethod) => {
    setRecoveryMethod(method);
    setContact('');
    setError('');
    setStep('contact');
  };

  // 获取输入框边框颜色（参考OTP模式）
  const getInputBorderColor = () => {
    if (contact.length === 0) return ""; // 默认边框色
    
    const isValid = validateContact(contact, recoveryMethod);
    
    let borderColor = "";
    if (isFocused) {
      // 焦点状态
      borderColor = isValid ? "border-green-500" : "border-blue-500";
    } else {
      // 非焦点状态
      borderColor = isValid ? "border-green-500" : "border-gray-300";
    }
    
    return borderColor;
  };

  // 智能输入处理
  const handleContactChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    
    // 检测输入类型
    const detectedType = detectInputType(value);
    
    // 如果检测到的类型与当前模式不同，自动切换
    if (detectedType !== recoveryMethod) {
      console.log('🔄 Auto-switching recovery method from', recoveryMethod, 'to', detectedType);
      setRecoveryMethod(detectedType);
    }
    
    // 根据检测到的类型进行格式化
    if (detectedType === 'phone') {
      setContact(formatPhoneNumber(value));
    } else {
      setContact(value);
    }
    
    // 清除错误信息
    setError('');
  };

  // 检查联系方式是否有效
  const isContactValid = validateContact(contact, recoveryMethod);

  // 发送验证码
  const handleSendCode = async () => {
    if (!contact) {
      setError(`Please enter your ${recoveryMethod === 'email' ? 'email address' : 'phone number'}`);
      return;
    }

    if (!isContactValid) {
      setError(`Please enter a valid ${recoveryMethod === 'email' ? 'email address' : 'phone number'}`);
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // 使用邮箱 API，但传递不同的联系方式
      const response = await apiSendResetCode({ 
        email: recoveryMethod === 'email' ? contact : `phone:${formatPhoneForDisplay(contact)}`
      });
      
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
      const response = await apiSendResetCode({ 
        email: recoveryMethod === 'email' ? contact : `phone:${formatPhoneForDisplay(contact)}`
      });
      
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
        email: recoveryMethod === 'email' ? contact : `phone:${formatPhoneForDisplay(contact)}`, 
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

  // 检查密码是否符合规则
  const passwordValidation = validatePassword(newPassword);
  const isPasswordValid = passwordValidation.isValid;
  const isPasswordsMatch = newPassword === confirmPassword;
  const canResetPassword = isPasswordValid && isPasswordsMatch && newPassword && confirmPassword;

  // 重置密码
  const handleResetPassword = async () => {
    if (!newPassword || !confirmPassword) {
      setError('Please fill in both password fields');
      return;
    }

    if (!isPasswordValid) {
      setError(passwordValidation.message);
      return;
    }

    if (!isPasswordsMatch) {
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
        email: recoveryMethod === 'email' ? contact : `phone:${formatPhoneForDisplay(contact)}`,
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
    if (step === 'contact') {
      setStep('method');
    } else if (step === 'verification') {
      setStep('contact');
    } else if (step === 'newPassword') {
      setStep('verification');
    }
  };

  if (!isOpen) return null;

  const isDark = theme?.includes('dark') || false;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className={`relative w-full max-w-md rounded-2xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl ${
        isDark ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
      }`}>
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            {(step === 'contact' || step === 'verification' || step === 'newPassword') && (
              <button
                onClick={handleBack}
                className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
            )}
            <h2 className="text-xl font-semibold">
              {step === 'method' && 'Choose Recovery Method'}
              {step === 'contact' && 'Enter Your Information'}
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
          {/* Method Selection Step */}
          {step === 'method' && (
            <div className="space-y-4">
              <div className="text-center mb-6">
                <p className="text-gray-600 dark:text-gray-300">
                  How would you like to recover your password?
                </p>
              </div>

              <div className="space-y-3">
                {/* Email Option */}
                <button
                  onClick={() => handleMethodSelect('email')}
                  className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                    isDark
                      ? 'border-gray-600 hover:border-blue-500 bg-gray-700 hover:bg-gray-600'
                      : 'border-gray-200 hover:border-blue-500 bg-gray-50 hover:bg-blue-50'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-full ${
                      isDark ? 'bg-blue-900/30' : 'bg-blue-100'
                    }`}>
                      <Mail className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Email Address</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        Send verification code to your email
                      </p>
                    </div>
                  </div>
                </button>

                {/* Phone Option */}
                <button
                  onClick={() => handleMethodSelect('phone')}
                  className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                    isDark
                      ? 'border-gray-600 hover:border-green-500 bg-gray-700 hover:bg-gray-600'
                      : 'border-gray-200 hover:border-green-500 bg-gray-50 hover:bg-green-50'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-full ${
                      isDark ? 'bg-green-900/30' : 'bg-green-100'
                    }`}>
                      <Phone className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Phone Number</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-300">
                        Send SMS verification code to your phone
                      </p>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* Contact Input Step */}
          {step === 'contact' && (
            <div className="space-y-4">
              <div className="text-center mb-6">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${
                  recoveryMethod === 'email' 
                    ? (isDark ? 'bg-blue-900/30' : 'bg-blue-50')
                    : (isDark ? 'bg-green-900/30' : 'bg-green-50')
                }`}>
                  {recoveryMethod === 'email' ? (
                    <Mail className="w-8 h-8 text-blue-600" />
                  ) : (
                    <MessageSquare className="w-8 h-8 text-green-600" />
                  )}
                </div>
                <p className="text-gray-600 dark:text-gray-300">
                  {recoveryMethod === 'email' 
                    ? "Enter your email address and we'll send you a verification code."
                    : "Enter your phone number and we'll send you an SMS verification code."
                  }
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2 flex items-center gap-2">
                  <span className={`inline-flex items-center gap-1 ${
                    recoveryMethod === 'email' ? 'text-blue-600' : 'text-green-600'
                  }`}>
                    {recoveryMethod === 'email' ? (
                      <><Mail className="w-4 h-4" /> Email Address</>
                    ) : (
                      <><Phone className="w-4 h-4" /> Phone Number</>
                    )}
                  </span>
                  {contact && (
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      (Auto-detected: {recoveryMethod === 'email' ? 'Email' : 'SMS'})
                    </span>
                  )}
                </label>
                <input
                  type={recoveryMethod === 'email' ? 'email' : 'tel'}
                  value={contact}
                  onChange={handleContactChange}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  placeholder={
                    recoveryMethod === 'email' 
                      ? 'Enter your email address'
                      : 'Enter your phone number (09xxxxxxxxx)'
                  }
                  className={`w-full px-4 py-3 rounded-xl border-2 transition-colors focus:outline-none ${
                    getInputBorderColor() || (isDark 
                      ? 'bg-gray-700 border-gray-600 focus:border-blue-500 text-white placeholder-gray-400' 
                      : 'bg-gray-50 border-gray-200 focus:border-blue-500 text-gray-900 placeholder-gray-500'
                    )
                  } ${
                    isDark ? 'bg-gray-700 text-white placeholder-gray-400' : 'bg-gray-50 text-gray-900 placeholder-gray-500'
                  }`}
                  autoComplete={recoveryMethod === 'email' ? 'email' : 'tel'}
                />
              </div>

              {error && (
                <p className="text-red-500 text-sm text-center">{error}</p>
              )}

              <button
                onClick={handleSendCode}
                disabled={isLoading || !isContactValid}
                className={`w-full py-3 px-4 rounded-xl font-semibold transition-all ${
                  isLoading || !isContactValid
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : recoveryMethod === 'email'
                      ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-xl'
                      : 'bg-green-600 hover:bg-green-700 text-white shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-xl'
                }`}
              >
                {isLoading ? 'Sending...' : `Send ${recoveryMethod === 'email' ? 'Email' : 'SMS'} Code`}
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
                <p className={`font-semibold ${
                  recoveryMethod === 'email' ? 'text-blue-600' : 'text-green-600'
                }`}>
                  {recoveryMethod === 'email' ? contact : formatPhoneForDisplay(contact)}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-3 text-center">
                  Enter Verification Code
                </label>
                <div className="flex justify-center gap-2">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => { inputRefs.current[index] = el; }}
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
                      : recoveryMethod === 'email' 
                        ? 'text-blue-600 hover:text-blue-700'
                        : 'text-green-600 hover:text-green-700'
                  } transition-colors`}
                >
                  {countdown > 0 ? `Resend in ${countdown}s` : `Resend ${recoveryMethod === 'email' ? 'Email' : 'SMS'}`}
                </button>
              </div>

              <button
                onClick={() => handleVerifyCode()}
                disabled={isLoading || otp.some(digit => !digit)}
                className={`w-full py-3 px-4 rounded-xl font-semibold transition-all ${
                  isLoading || otp.some(digit => !digit)
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : recoveryMethod === 'email'
                      ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-xl'
                      : 'bg-green-600 hover:bg-green-700 text-white shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-xl'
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
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Enter new password (8-32 chars)"
                    className={`w-full px-4 py-3 pr-12 rounded-xl border-2 transition-colors focus:outline-none ${
                      newPassword.length === 0
                        ? (isDark 
                            ? 'bg-gray-700 border-gray-600 focus:border-blue-500 text-white placeholder-gray-400' 
                            : 'bg-gray-50 border-gray-200 focus:border-blue-500 text-gray-900 placeholder-gray-500')
                        : isPasswordValid
                          ? 'border-green-500 bg-green-50 dark:bg-green-900/20 text-gray-900 dark:text-white'
                          : 'border-red-500 bg-red-50 dark:bg-red-900/20 text-gray-900 dark:text-white'
                    } ${isDark ? 'text-white placeholder-gray-400' : 'text-gray-900 placeholder-gray-500'}`}
                    autoComplete="new-password"
                  />
                  {shouldRenderButtons && (
                    <button
                      type="button"
                      onClick={togglePassword}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? "👁️‍🗨️" : "👁️"}
                    </button>
                  )}
                </div>
                
                {/* 密码强度指示器 */}
                {newPassword && (
                  <div className="mt-2">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-300 ${
                            getPasswordStrength(newPassword).color === 'green' ? 'bg-green-500' :
                            getPasswordStrength(newPassword).color === 'yellow' ? 'bg-yellow-500' :
                            'bg-red-500'
                          }`}
                          style={{ width: `${(getPasswordStrength(newPassword).strength / 4) * 100}%` }}
                        />
                      </div>
                      <span className={`text-xs font-medium ${
                        getPasswordStrength(newPassword).color === 'green' ? 'text-green-600' :
                        getPasswordStrength(newPassword).color === 'yellow' ? 'text-yellow-600' :
                        'text-red-600'
                      }`}>
                        {getPasswordStrength(newPassword).text}
                      </span>
                    </div>
                    
                    {/* 密码规则提示 */}
                    <div className="text-xs space-y-1">
                      <div className={`flex items-center gap-1 ${newPassword.length >= 8 && newPassword.length <= 32 ? 'text-green-600' : 'text-red-600'}`}>
                        <span>{newPassword.length >= 8 && newPassword.length <= 32 ? '✓' : '✗'}</span>
                        <span>8-32 characters long</span>
                      </div>
                      <div className={`flex items-center gap-1 ${/[a-zA-Z]/.test(newPassword) ? 'text-green-600' : 'text-red-600'}`}>
                        <span>{/[a-zA-Z]/.test(newPassword) ? '✓' : '✗'}</span>
                        <span>Contains letters</span>
                      </div>
                      <div className={`flex items-center gap-1 ${/\d/.test(newPassword) ? 'text-green-600' : 'text-red-600'}`}>
                        <span>{/\d/.test(newPassword) ? '✓' : '✗'}</span>
                        <span>Contains numbers</span>
                      </div>
                      <div className={`flex items-center gap-1 ${/[A-Z]/.test(newPassword) ? 'text-green-600' : 'text-red-600'}`}>
                        <span>{/[A-Z]/.test(newPassword) ? '✓' : '✗'}</span>
                        <span>Contains uppercase letters</span>
                      </div>
                      <div className={`flex items-center gap-1 ${/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(newPassword) ? 'text-green-600' : 'text-red-600'}`}>
                        <span>{/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(newPassword) ? '✓' : '✗'}</span>
                        <span>Contains special characters (!@#$%...)</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Confirm Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirm new password"
                    className={`w-full px-4 py-3 pr-12 rounded-xl border-2 transition-colors focus:outline-none ${
                      confirmPassword.length === 0
                        ? (isDark 
                            ? 'bg-gray-700 border-gray-600 focus:border-blue-500 text-white placeholder-gray-400' 
                            : 'bg-gray-50 border-gray-200 focus:border-blue-500 text-gray-900 placeholder-gray-500')
                        : isPasswordsMatch && confirmPassword
                          ? 'border-green-500 bg-green-50 dark:bg-green-900/20 text-gray-900 dark:text-white'
                          : 'border-red-500 bg-red-50 dark:bg-red-900/20 text-gray-900 dark:text-white'
                    } ${isDark ? 'text-white placeholder-gray-400' : 'text-gray-900 placeholder-gray-500'}`}
                    autoComplete="new-password"
                  />
                  {shouldRenderButtons && (
                    <button
                      type="button"
                      onClick={togglePassword}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? "👁️‍🗨️" : "👁️"}
                    </button>
                  )}
                </div>
                
                {/* 密码匹配提示 */}
                {confirmPassword && (
                  <div className="mt-1">
                    <div className={`flex items-center gap-1 text-xs ${
                      isPasswordsMatch ? 'text-green-600' : 'text-red-600'
                    }`}>
                      <span>{isPasswordsMatch ? '✓' : '✗'}</span>
                      <span>{isPasswordsMatch ? 'Passwords match' : 'Passwords do not match'}</span>
                    </div>
                  </div>
                )}
              </div>

              {error && (
                <p className="text-red-500 text-sm text-center">{error}</p>
              )}

              <button
                onClick={handleResetPassword}
                disabled={isLoading || !canResetPassword}
                className={`w-full py-3 px-4 rounded-xl font-semibold transition-all ${
                  isLoading || !canResetPassword
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 text-white shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-xl'
                }`}
              >
                {isLoading ? 'Updating...' : 'Update Password'}
              </button>
              
              {/* 按钮状态提示 */}
              {!canResetPassword && newPassword && confirmPassword && (
                <p className="text-xs text-gray-500 dark:text-gray-400 text-center mt-2">
                  Please ensure password meets all requirements and passwords match
                </p>
              )}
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
