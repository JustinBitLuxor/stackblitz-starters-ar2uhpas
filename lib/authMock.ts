// 🔐 Auth Mock API Layer
import { AuthUser, AuthSession, AuthCredentials, AuthOTPCredentials, AuthStats, AuthLoginResponse, AuthLogoutResponse, AuthVerifyResponse } from '@/types/auth';

// 忘记密码相关接口
export interface ForgotPasswordRequest {
  email: string;
}

export interface ForgotPasswordResponse {
  success: boolean;
  message: string;
  error?: string;
}

export interface VerifyResetCodeRequest {
  email: string;
  code: string;
}

export interface VerifyResetCodeResponse {
  success: boolean;
  message: string;
  resetToken?: string;
  error?: string;
}

export interface ResetPasswordRequest {
  email: string;
  resetToken: string;
  newPassword: string;
}

export interface ResetPasswordResponse {
  success: boolean;
  message: string;
  error?: string;
}

// Helper functions
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
const randomFail = (probability: number = 0.1) => Math.random() < probability;

// Mock Data
const generateMockUser = (username: string): AuthUser => {
  const generateNickname = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = 'king';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  };

  return {
    id: `auth_${username.toLowerCase()}`,
    username: username,
    email: `${username}@example.com`,
    phone: `+63${Math.floor(Math.random() * 9000000000) + 1000000000}`,
    nickname: generateNickname(),
    avatar: '/images/vip/persona/6f1cf1f301d4a46a0555315fa91f116e.avif',
    isVerified: true,
    createdAt: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString(),
    lastLoginAt: new Date().toISOString(),
  };
};

const generateMockSession = (user: AuthUser): AuthSession => {
  const now = new Date();
  const expiresAt = new Date(now.getTime() + 24 * 60 * 60 * 1000); // 24 hours

  return {
    accessToken: `access_${Math.random().toString(36).substr(2, 9)}`,
    refreshToken: `refresh_${Math.random().toString(36).substr(2, 9)}`,
    expiresAt: expiresAt.toISOString(),
    user,
  };
};

const generateMockStats = (): AuthStats => ({
  totalLogins: Math.floor(Math.random() * 500) + 50,
  lastLoginIp: `192.168.1.${Math.floor(Math.random() * 255)}`,
  loginStreak: Math.floor(Math.random() * 30) + 1,
  accountAge: Math.floor(Math.random() * 365) + 30,
});

// API Functions
export async function apiLogin(credentials: AuthCredentials): Promise<AuthLoginResponse> {
  await sleep(800 + Math.random() * 400);
  
  if (randomFail(0.05)) {
    throw new Error('Network error, please try again.');
  }
  
  // 简单的模拟登录验证 - 接受任何合理的用户名和 demo 密码
  if (credentials.password === 'demo' && credentials.username && credentials.username.length >= 3) {
    const user = generateMockUser(credentials.username);
    const session = generateMockSession(user);
    
    return {
      success: true,
      session,
      message: 'Login successful',
    };
  }
  
  return {
    success: false,
    message: 'Invalid username or password',
  };
}

export async function apiLoginWithOTP(credentials: AuthOTPCredentials): Promise<AuthLoginResponse> {
  await sleep(1000 + Math.random() * 500);
  
  if (randomFail(0.05)) {
    throw new Error('Network error, please try again.');
  }
  
  // 简单的模拟 OTP 验证 - 接受任何 6 位数字
  if (credentials.otp && credentials.otp.length === 6 && /^\d{6}$/.test(credentials.otp) && credentials.username && credentials.username.length >= 3) {
    const user = generateMockUser(credentials.username);
    const session = generateMockSession(user);
    
    return {
      success: true,
      session,
      message: 'OTP verification successful',
    };
  }
  
  return {
    success: false,
    message: 'Invalid OTP or username',
  };
}

export async function apiLogout(): Promise<AuthLogoutResponse> {
  await sleep(300);
  
  if (randomFail(0.02)) {
    throw new Error('Network error during logout.');
  }
  
  return {
    success: true,
    message: 'Logged out successfully',
  };
}

export async function apiVerifySession(accessToken: string): Promise<AuthVerifyResponse> {
  await sleep(200);
  
  if (randomFail(0.03)) {
    throw new Error('Network error during session verification.');
  }
  
  // 简单的 token 验证 - 检查格式
  if (accessToken && accessToken.startsWith('access_')) {
    // 模拟从 token 中解析用户信息
    const username = 'demo'; // 在实际应用中会从 token 解析
    const user = generateMockUser(username);
    
    return {
      success: true,
      user,
      message: 'Session valid',
    };
  }
  
  return {
    success: false,
    message: 'Invalid or expired session',
  };
}

export async function apiRefreshSession(refreshToken: string): Promise<AuthLoginResponse> {
  await sleep(400);
  
  if (randomFail(0.03)) {
    throw new Error('Network error during token refresh.');
  }
  
  if (refreshToken && refreshToken.startsWith('refresh_')) {
    const username = 'demo'; // 在实际应用中会从 refresh token 解析
    const user = generateMockUser(username);
    const session = generateMockSession(user);
    
    return {
      success: true,
      session,
      message: 'Session refreshed successfully',
    };
  }
  
  return {
    success: false,
    message: 'Invalid refresh token',
  };
}

export async function apiGetUserData(userId: string): Promise<AuthUser> {
  await sleep(300);
  
  if (randomFail(0.05)) {
    throw new Error('Failed to fetch user data.');
  }
  
  return generateMockUser(userId.replace('auth_', ''));
}

export async function apiGetAuthStats(userId: string): Promise<AuthStats> {
  await sleep(200);
  
  if (randomFail(0.05)) {
    throw new Error('Failed to fetch auth stats.');
  }
  
  return generateMockStats();
}

// OTP related APIs
export async function apiSendOTP(username: string): Promise<{ success: boolean; message: string }> {
  await sleep(500);
  
  if (randomFail(0.05)) {
    throw new Error('Failed to send OTP.');
  }
  
  if (username && username.length >= 3) {
    return {
      success: true,
      message: 'OTP sent successfully',
    };
  }
  
  return {
    success: false,
    message: 'Invalid username',
  };
}

// 忘记密码相关 APIs
export async function apiSendResetCode(request: ForgotPasswordRequest): Promise<ForgotPasswordResponse> {
  const contact = request.email;
  const isPhoneRecovery = contact.startsWith('phone:');
  const actualContact = isPhoneRecovery ? contact.replace('phone:', '') : contact;
  
  console.log('🔐 Mock API: Sending reset code to', actualContact, isPhoneRecovery ? '(SMS)' : '(Email)');
  await sleep(800 + Math.random() * 400);
  
  if (randomFail(0.05)) {
    throw new Error('Network error occurred');
  }
  
  if (isPhoneRecovery) {
    // 验证手机号格式
    const phoneRegex = /^\+63\d{10}$/;
    if (!phoneRegex.test(actualContact)) {
      return {
        success: false,
        message: 'Invalid phone number format',
        error: 'INVALID_PHONE'
      };
    }
    
    // 模拟手机号不存在的情况 (5% 概率)
    if (randomFail(0.05)) {
      return {
        success: false,
        message: 'Phone number not found in our system',
        error: 'PHONE_NOT_FOUND'
      };
    }
    
    return {
      success: true,
      message: 'SMS verification code sent successfully to your phone'
    };
  } else {
    // 验证邮箱格式
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(actualContact)) {
      return {
        success: false,
        message: 'Invalid email address',
        error: 'INVALID_EMAIL'
      };
    }
    
    // 模拟邮箱不存在的情况 (5% 概率)
    if (randomFail(0.05)) {
      return {
        success: false,
        message: 'Email address not found in our system',
        error: 'EMAIL_NOT_FOUND'
      };
    }
    
    return {
      success: true,
      message: 'Reset code sent successfully to your email'
    };
  }
}

export async function apiVerifyResetCode(request: VerifyResetCodeRequest): Promise<VerifyResetCodeResponse> {
  const contact = request.email;
  const isPhoneRecovery = contact.startsWith('phone:');
  const actualContact = isPhoneRecovery ? contact.replace('phone:', '') : contact;
  
  console.log('🔐 Mock API: Verifying reset code', request.code, 'for', actualContact, isPhoneRecovery ? '(SMS)' : '(Email)');
  await sleep(600 + Math.random() * 300);
  
  if (randomFail(0.05)) {
    throw new Error('Network error occurred');
  }
  
  // 验证验证码格式
  if (!/^\d{6}$/.test(request.code)) {
    return {
      success: false,
      message: 'Invalid verification code format',
      error: 'INVALID_CODE_FORMAT'
    };
  }
  
  // 模拟验证码错误的情况 (10% 概率，除非是特定的测试码)
  const testCodes = ['123456', '888888', '000000'];
  if (!testCodes.includes(request.code) && randomFail(0.1)) {
    return {
      success: false,
      message: 'Invalid or expired verification code',
      error: 'INVALID_CODE'
    };
  }
  
  // 生成重置令牌
  const resetToken = `reset_${Math.random().toString(36).substr(2, 16)}`;
  
  return {
    success: true,
    message: 'Verification code verified successfully',
    resetToken
  };
}

export async function apiResetPassword(request: ResetPasswordRequest): Promise<ResetPasswordResponse> {
  const contact = request.email;
  const isPhoneRecovery = contact.startsWith('phone:');
  const actualContact = isPhoneRecovery ? contact.replace('phone:', '') : contact;
  
  console.log('🔐 Mock API: Resetting password for', actualContact, isPhoneRecovery ? '(via SMS)' : '(via Email)');
  await sleep(1000 + Math.random() * 500);
  
  if (randomFail(0.05)) {
    throw new Error('Network error occurred');
  }
  
  // 验证重置令牌格式
  if (!request.resetToken || !request.resetToken.startsWith('reset_')) {
    return {
      success: false,
      message: 'Invalid or expired reset token',
      error: 'INVALID_TOKEN'
    };
  }
  
  // 验证新密码
  if (!request.newPassword || request.newPassword.length < 6) {
    return {
      success: false,
      message: 'Password must be at least 6 characters long',
      error: 'WEAK_PASSWORD'
    };
  }
  
  // 模拟令牌过期的情况 (5% 概率)
  if (randomFail(0.05)) {
    return {
      success: false,
      message: 'Reset token has expired. Please request a new reset code.',
      error: 'TOKEN_EXPIRED'
    };
  }
  
  return {
    success: true,
    message: 'Password reset successfully'
  };
}
