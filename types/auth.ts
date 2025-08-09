// 🔐 Auth System Types
export interface AuthUser {
  id: string;
  username: string;
  email?: string;
  phone?: string;
  nickname: string;
  avatar: string;
  isVerified: boolean;
  createdAt: string;
  lastLoginAt: string;
}

export interface AuthCredentials {
  username: string;
  password: string;
  rememberMe?: boolean;
}

export interface AuthOTPCredentials {
  username: string;
  otp: string;
}

export interface AuthSession {
  accessToken: string;
  refreshToken: string;
  expiresAt: string;
  user: AuthUser;
}

export interface AuthStats {
  totalLogins: number;
  lastLoginIp: string;
  loginStreak: number;
  accountAge: number; // days
}

// API Response Types
export interface AuthLoginResponse {
  success: boolean;
  session?: AuthSession;
  message?: string;
}

export interface AuthLogoutResponse {
  success: boolean;
  message?: string;
}

export interface AuthVerifyResponse {
  success: boolean;
  user?: AuthUser;
  message?: string;
}

// Component Props Types
export interface AuthFormProps {
  onSubmit: (credentials: AuthCredentials) => void;
  loading?: boolean;
  error?: string;
}

export interface AuthOTPFormProps {
  onSubmit: (credentials: AuthOTPCredentials) => void;
  loading?: boolean;
  error?: string;
  onResendOTP?: () => void;
}

// Auth Store State Types
export interface AuthState {
  // User State
  user: AuthUser | null;
  session: AuthSession | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  error: string | null;
  
  // Auth Stats
  stats: AuthStats | null;
  
  // Actions
  login: (credentials: AuthCredentials) => Promise<void>;
  loginWithOTP: (credentials: AuthOTPCredentials) => Promise<void>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
  verifySession: () => Promise<boolean>;
  clearError: () => void;
  
  // Data fetching
  fetchUserData: () => Promise<void>;
  fetchStats: () => Promise<void>;
}

// Auth Mode Types
export type AuthMode = 'password' | 'otp';

// Auth Route Protection
export interface AuthGuardProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  redirectTo?: string;
}
