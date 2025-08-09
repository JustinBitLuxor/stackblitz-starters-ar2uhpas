# 🔐 Auth System Migration Guide

## 📋 Overview

This guide outlines the migration from the old VIP-based authentication system to the new standardized Auth system.

## 🎯 Migration Goals

1. **Centralized Authentication** - Single source of truth for auth state
2. **Standardized API Layer** - Consistent mock API pattern
3. **Type Safety** - Comprehensive TypeScript types
4. **Component Compatibility** - Smooth transition for existing components
5. **Enhanced Security** - Better session management and token handling

## 🏗️ New Architecture

### **Core Components**
```
types/auth.ts           # Complete type definitions
lib/authMock.ts         # Mock API layer
stores/authStore.ts     # Zustand store with persistence
hooks/useAuth.ts        # Multiple specialized hooks
contexts/AuthProviderNew.tsx  # New provider with auto-session management
```

### **Component Examples**
```
components/auth/PasswordFormNew.tsx  # New password form
components/auth/OTPFormNew.tsx       # New OTP form
app/[locale]/auth-new/page.tsx       # New auth page
app/[locale]/auth-test/page.tsx      # Testing interface
```

## 🔄 Migration Steps

### **Step 1: Replace Auth Hooks**

**Old:**
```typescript
import { useVip } from '@/hooks/useVip';
const { isLoggedIn, user, login } = useVip();
```

**New:**
```typescript
import { useAuth } from '@/hooks/useAuth';
const { isLoggedIn, user, login } = useAuth();
```

### **Step 2: Update Login Calls**

**Old:**
```typescript
const success = await login(username, password);
if (success) { /* handle success */ }
```

**New:**
```typescript
try {
  await login({ username, password });
  // Success - no return value needed
} catch (error) {
  // Handle error
}
```

### **Step 3: Update Auth Redirects**

**Old:**
```typescript
router.push('/auth?mode=otp');
```

**New:**
```typescript
router.push(`/${locale}/auth-new?mode=otp`);
```

### **Step 4: Replace Auth Checks**

**Old:**
```typescript
function isLoggedIn() {
  return !!localStorage.getItem('token');
}
```

**New:**
```typescript
import { useAuth } from '@/hooks/useAuth';
const { isLoggedIn } = useAuth();
```

## 📊 Hook Specialization

### **useAuth()** - General Purpose
```typescript
const {
  user,           // AuthUser | null
  isLoggedIn,     // boolean
  isLoading,      // boolean
  error,          // string | null
  login,          // (credentials) => Promise<void>
  loginWithOTP,   // (credentials) => Promise<void>
  logout,         // () => Promise<void>
  clearError,     // () => void
} = useAuth();
```

### **useAuthLogin()** - Login Focused
```typescript
const {
  login,
  loginWithOTP,
  isLoading,
  error,
  clearError,
} = useAuthLogin();
```

### **useAuthUser()** - User Data
```typescript
const {
  user,
  isLoggedIn,
  fetchUserData,
} = useAuthUser();
```

### **useAuthSession()** - Session Management
```typescript
const {
  session,
  refreshSession,
  verifySession,
  logout,
} = useAuthSession();
```

## 🔗 VIP Compatibility

For components that still need VIP-specific data:

```typescript
import { useAuthVipCompatibility } from '@/hooks/useAuth';

const {
  user,           // VipUser format
  isLoggedIn,
  login,          // Returns boolean for compatibility
  logout,
  stats,          // VIP stats
  rewards,        // VIP rewards
} = useAuthVipCompatibility();
```

## 🧪 Testing

### **Test Page**
Visit: `http://localhost:3001/en/auth-test`

### **Login Credentials**
- **Username**: Any string (3+ characters)
- **Password**: `demo`
- **OTP**: Any 6-digit number

### **New Auth Page**
Visit: `http://localhost:3001/en/auth-new`

## 📝 Component Migration Checklist

### **✅ Completed**
- [x] AuthProviderNew integrated in layout
- [x] GameLaunchButton → useAuth
- [x] CheckInBoard → useAuth  
- [x] HeaderCarousel → useAuth
- [x] New auth forms created
- [x] New auth page created

### **🔄 In Progress**
- [ ] Header component
- [ ] GameDataDashboard
- [ ] Wallet page
- [ ] VIP Club page
- [ ] Other game-related components

### **⏳ Pending**
- [ ] Replace old auth page
- [ ] Update all auth redirects
- [ ] Clean up old VIP auth logic
- [ ] Update documentation

## 🚨 Breaking Changes

1. **Login Function Signature**
   - Old: `login(username: string, password: string): Promise<boolean>`
   - New: `login({ username, password }: AuthCredentials): Promise<void>`

2. **Error Handling**
   - Old: Check return value
   - New: Use try-catch blocks

3. **Auth State Location**
   - Old: VipContext
   - New: AuthStore (Zustand)

4. **Session Management**
   - Old: localStorage only
   - New: Automatic session refresh and validation

## 🔧 Troubleshooting

### **Common Issues**

1. **"useAuth must be used within AuthProvider"**
   - Ensure AuthProviderNew is in app layout

2. **Login not working**
   - Check demo credentials (username: any, password: "demo")
   - Verify network requests in dev tools

3. **Session not persisting**
   - Check browser localStorage for 'auth-store'
   - Verify AuthProviderNew is properly mounted

### **Debug Tools**

1. **Auth Test Page** - Complete testing interface
2. **Browser DevTools** - Check localStorage and network
3. **Console Logs** - Auth operations are logged

## 📈 Benefits

### **Developer Experience**
- ✅ **Type Safety** - Complete TypeScript coverage
- ✅ **Consistent API** - Standardized patterns across all auth operations
- ✅ **Better Testing** - Dedicated test interface and mock data
- ✅ **Modular Hooks** - Use only what you need

### **User Experience**
- ✅ **Auto Session Management** - Automatic refresh and validation
- ✅ **Better Error Handling** - Clear error messages and states
- ✅ **Persistent Login** - Reliable session persistence
- ✅ **Multiple Login Methods** - Password and OTP support

### **Maintainability**
- ✅ **Centralized Logic** - All auth logic in one place
- ✅ **Easy API Migration** - Simple to switch from mock to real APIs
- ✅ **Backward Compatible** - Existing components continue to work
- ✅ **Future Proof** - Extensible architecture for new features

## 🎯 Next Steps

1. **Continue Component Migration** - Update remaining components
2. **Replace Old Auth Page** - Switch from `/auth` to `/auth-new`
3. **Clean Up Old Code** - Remove deprecated VIP auth logic
4. **Performance Testing** - Validate new system performance
5. **Real API Integration** - Prepare for production API switch
