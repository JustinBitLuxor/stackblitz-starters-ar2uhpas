"use client";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { CreditCard, Wallet as WalletIcon, Check, X, RotateCcw } from "lucide-react";
import { useVip } from '@/hooks/useVip';
import { useTheme } from '@/theme/ThemeProvider';
import Image from "next/image";

// 支付方式数据
const paymentMethods = [
  {
    id: 'gcash',
    name: 'GCash',
    icon: '/wallet/Gcash.png',
    description: 'GCash',
    minAmount: 100,
    maxAmount: 50000,
    processingTime: '5-15 minutes',
    fees: 'Free'
  },
  {
    id: 'union-bank',
    name: 'UnionBank',
    icon: '/wallet/union-bank.png',
    description: 'UnionBank',
    minAmount: 500,
    maxAmount: 100000,
    processingTime: '30-60 minutes',
    fees: '₱25-₱50'
  },
  {
    id: 'fortunepay',
    name: 'FortunePay',
    icon: '/wallet/FortunePay.png',
    description: 'FortunePay',
    minAmount: 200,
    maxAmount: 75000,
    processingTime: '10-30 minutes',
    fees: '₱20-₱100'
  },
  {
    id: 'grabpay',
    name: 'GrabPay',
    icon: '/wallet/grabpay.png',
    description: 'GrabPay',
    minAmount: 100,
    maxAmount: 25000,
    processingTime: '5-15 minutes',
    fees: 'Free'
  },
  {
    id: 'maya',
    name: 'Maya',
    icon: '/wallet/maya.jpg',
    description: 'Maya',
    minAmount: 100,
    maxAmount: 50000,
    processingTime: '5-15 minutes',
    fees: 'Free'
  },
  {
    id: 'banko',
    name: 'BanKo',
    icon: '/wallet/banko.png',
    description: 'banko',
    minAmount: 300,
    maxAmount: 80000,
    processingTime: '15-45 minutes',
    fees: '₱15-₱75'
  },
  {
    id: 'voucher',
    name: 'Voucher',
    icon: '/wallet/voucher.png',
    description: 'voucher',
    minAmount: 50,
    maxAmount: 10000,
    processingTime: 'Instant',
    fees: '₱10-₱50'
  }
];

// 预设金额
const presetAmounts = [
  { value: 50, label: '+ 50' },
  { value: 100, label: '+ 100' },
  { value: 200, label: '+ 200' },
  { value: 500, label: '+ 500' },
  { value: 1000, label: '+ 1000' },
  { value: 10000, label: '+ 10000' }
];

// 促销活动
const promotions = [
  {
    id: 'topup-coupon',
    title: '15% Top-up Coupon',
    description: 'Capped At ₱ 500',
    terms: '3x turnover of deposited and bonus',
    badge: 'TOU',
    bonus: '15%'
  }
];

export default function WalletPage() {
  const router = useRouter();
  const { user, isLoggedIn, isLoading } = useVip();
  const { theme, colorMode } = useTheme();
  
  // 页面状态
  const [activeTab, setActiveTab] = useState<'deposit' | 'withdraw'>('deposit');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('gcash');
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [selectedPromotion, setSelectedPromotion] = useState<string | null>(null);
  const [amountError, setAmountError] = useState<string>('');
  const [totalAmount, setTotalAmount] = useState<number>(0);

  // 模拟账户余额
  const accountBalance = 1250.50;

  // 检查登录状态
  useEffect(() => {
    // 只有在加载完成后才检查登录状态
    if (!isLoading && !isLoggedIn) {
      router.push('/auth?mode=password');
    }
  }, [isLoggedIn, isLoading, router]);

  // 当支付方式改变时重置金额
  useEffect(() => {
    setCustomAmount('');
    setTotalAmount(0);
    setSelectedAmount(null);
    setAmountError('');
  }, [selectedPaymentMethod]);

  // 计算优惠金
  const calculateBonus = () => {
    if (!selectedPromotion || totalAmount === 0) return 0;
    const bonusRate = 0.15; // 15%
    const maxBonus = 500; // 最高500
    const bonus = totalAmount * bonusRate;
    return Math.min(bonus, maxBonus);
  };

  // 验证金额
  const validateAmount = (amount: string) => {
    const numAmount = parseFloat(amount);
    const selectedMethod = paymentMethods.find(m => m.id === selectedPaymentMethod);
    
    if (!amount) {
      setAmountError('This field is required');
      return false;
    }
    
    if (!selectedMethod) {
      setAmountError('Please select a payment method');
      return false;
    }
    
    if (numAmount < selectedMethod.minAmount) {
      setAmountError(`Minimum amount is ₱ ${selectedMethod.minAmount.toLocaleString()}`);
      return false;
    }
    
    if (numAmount > selectedMethod.maxAmount) {
      setAmountError(`Maximum amount is ₱ ${selectedMethod.maxAmount.toLocaleString()}`);
      return false;
    }
    
    setAmountError('');
    return true;
  };

  // 处理自定义金额变化
  const handleCustomAmountChange = (value: string) => {
    setCustomAmount(value);
    const numValue = parseFloat(value) || 0;
    setTotalAmount(numValue);
    if (value) {
      validateAmount(value);
    } else {
      setAmountError('');
    }
  };

  // 处理预设金额选择 - 累加功能
  const handlePresetAmountSelect = (amount: number) => {
    const newTotal = totalAmount + amount;
    setTotalAmount(newTotal);
    setCustomAmount(newTotal.toString());
    setSelectedAmount(amount);
    setAmountError('');
  };

  // 一键清除功能
  const handleClearAmount = () => {
    setCustomAmount('');
    setTotalAmount(0);
    setSelectedAmount(null);
    setAmountError('');
  };

  // 处理提交
  const handleSubmit = () => {
    const amount = totalAmount;
    if (!amount || !validateAmount(amount.toString())) {
      return;
    }
    
    // TODO: 处理支付逻辑
    console.log('Processing payment:', {
      method: selectedPaymentMethod,
      amount,
      promotion: selectedPromotion,
      type: activeTab
    });
  };

  // 获取动态快捷金额
  const getDynamicPresetAmounts = () => {
    const selectedMethod = paymentMethods.find(m => m.id === selectedPaymentMethod);
    if (!selectedMethod) return presetAmounts;
    
    const { minAmount, maxAmount } = selectedMethod;
    const amounts = [];
    
    // 根据不同的金额区间设计不同的快捷金额策略
    if (maxAmount <= 1000) {
      // 小额支付方式 (如 Voucher: 50-10000) - 但这里应该是50-10000，逻辑有误
      // 重新设计：50, 100, 200, 500, 1000, 10000
      amounts.push({ value: 50, label: '+ 50' });
      amounts.push({ value: 100, label: '+ 100' });
      amounts.push({ value: 200, label: '+ 200' });
      amounts.push({ value: 500, label: '+ 500' });
      amounts.push({ value: 1000, label: '+ 1,000' });
      amounts.push({ value: 10000, label: '+ 10,000' });
    } else if (maxAmount <= 25000) {
      // 中额支付方式 (如 GrabPay: 100-25000)
      amounts.push({ value: 100, label: '+ 100' });
      amounts.push({ value: 500, label: '+ 500' });
      amounts.push({ value: 1000, label: '+ 1,000' });
      amounts.push({ value: 5000, label: '+ 5,000' });
      amounts.push({ value: 10000, label: '+ 10,000' });
      amounts.push({ value: 25000, label: '+ 25,000' });
    } else if (maxAmount <= 50000) {
      // 大额支付方式 (如 GCash, Maya: 100-50000)
      amounts.push({ value: 100, label: '+ 100' });
      amounts.push({ value: 500, label: '+ 500' });
      amounts.push({ value: 1000, label: '+ 1,000' });
      amounts.push({ value: 5000, label: '+ 5,000' });
      amounts.push({ value: 20000, label: '+ 20,000' });
      amounts.push({ value: 50000, label: '+ 50,000' });
    } else if (maxAmount <= 75000) {
      // 中大额支付方式 (如 FortunePay: 200-75000)
      amounts.push({ value: 200, label: '+ 200' });
      amounts.push({ value: 1000, label: '+ 1,000' });
      amounts.push({ value: 5000, label: '+ 5,000' });
      amounts.push({ value: 20000, label: '+ 20,000' });
      amounts.push({ value: 50000, label: '+ 50,000' });
      amounts.push({ value: 75000, label: '+ 75,000' });
    } else if (maxAmount <= 80000) {
      // 中大额支付方式 (如 BanKo: 300-80000)
      amounts.push({ value: 300, label: '+ 300' });
      amounts.push({ value: 1000, label: '+ 1,000' });
      amounts.push({ value: 5000, label: '+ 5,000' });
      amounts.push({ value: 20000, label: '+ 20,000' });
      amounts.push({ value: 50000, label: '+ 50,000' });
      amounts.push({ value: 80000, label: '+ 80,000' });
    } else {
      // 超大额支付方式 (如 UnionBank: 500-100000)
      amounts.push({ value: 500, label: '+ 500' });
      amounts.push({ value: 1000, label: '+ 1,000' });
      amounts.push({ value: 5000, label: '+ 5,000' });
      amounts.push({ value: 20000, label: '+ 20,000' });
      amounts.push({ value: 50000, label: '+ 50,000' });
      amounts.push({ value: 100000, label: '+ 100,000' });
    }
    
    // 确保所有金额都在有效范围内，并去重
    const validAmounts = amounts
      .filter(amount => amount.value >= minAmount && amount.value <= maxAmount)
      .filter((amount, index, self) => self.findIndex(a => a.value === amount.value) === index);
    
    // 如果有效金额不足6个，补充一些合理的金额
    if (validAmounts.length < 6) {
      const step = Math.floor((maxAmount - minAmount) / (6 - validAmounts.length));
      for (let i = 1; i <= 6 - validAmounts.length; i++) {
        const value = minAmount + (step * i);
        if (value <= maxAmount && !validAmounts.find(a => a.value === value)) {
          validAmounts.push({ value, label: `+ ${value.toLocaleString()}` });
        }
      }
    }
    
    return validAmounts.slice(0, 6);
  };

  // 如果正在加载，显示加载状态
  if (isLoading) {
    return (
      <div className={`min-h-screen flex items-center justify-center transition-colors duration-200 ${colorMode === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 mx-auto mb-4" style={{ borderColor: 'var(--theme-primary)' }}></div>
          <p className={`transition-colors duration-200 ${colorMode === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Loading...</p>
        </div>
      </div>
    );
  }

  // 如果未登录，显示加载状态（这个会在 useEffect 中重定向）
  if (!isLoggedIn) {
    return (
      <div className={`min-h-screen flex items-center justify-center transition-colors duration-200 ${colorMode === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 mx-auto mb-4" style={{ borderColor: 'var(--theme-primary)' }}></div>
          <p className={`transition-colors duration-200 ${colorMode === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen flex flex-col pt-14 transition-colors duration-200 ${colorMode === 'dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* 紧凑的Wallet Header */}
      <div className="px-4 py-3">
        <div className={`rounded-xl shadow-sm p-4 transition-colors duration-200 ${
          colorMode === 'dark' ? 'bg-gray-800' : 'bg-white'
        }`}>
          {/* 标题和Tab切换器在同一行 */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className={`text-lg font-bold transition-colors duration-200 ${
                colorMode === 'dark' ? 'text-white' : 'text-gray-900'
              }`}>
                Wallet
              </h1>
            </div>
            
            {/* 紧凑的Tab切换器 */}
            <div className={`flex p-0.5 rounded-lg transition-colors duration-200 ${
              colorMode === 'dark' ? 'bg-gray-700' : 'bg-gray-100'
            }`}>
              <button
                onClick={() => setActiveTab('deposit')}
                className={`px-4 py-1.5 text-xs font-medium rounded-md transition-all duration-200 ${
                  activeTab === 'deposit'
                    ? `${
                        colorMode === 'dark'
                          ? 'bg-gray-600 text-white shadow-sm'
                          : 'bg-white text-gray-900 shadow-sm'
                      }`
                    : `${
                        colorMode === 'dark'
                          ? 'text-gray-300 hover:text-white'
                          : 'text-gray-500 hover:text-gray-800'
                      }`
                }`}
              >
                Deposit
              </button>
              <button
                onClick={() => setActiveTab('withdraw')}
                className={`px-4 py-1.5 text-xs font-medium rounded-md transition-all duration-200 ${
                  activeTab === 'withdraw'
                    ? `${
                        colorMode === 'dark'
                          ? 'bg-gray-600 text-white shadow-sm'
                          : 'bg-white text-gray-900 shadow-sm'
                      }`
                    : `${
                        colorMode === 'dark'
                          ? 'text-gray-300 hover:text-white'
                          : 'text-gray-500 hover:text-gray-800'
                      }`
                }`}
              >
                Withdraw
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-4 pb-8">
        {activeTab === 'deposit' ? (
          <div className="space-y-4">
            {/* Payment Methods */}
            <div>
              <h2 className={`text-base font-semibold mb-3 transition-colors duration-200 ${colorMode === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                Payment Methods
              </h2>
              <div className="grid grid-cols-4 gap-2">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setSelectedPaymentMethod(method.id)}
                    className={`p-2 rounded-xl border-2 transition-all duration-200 ${
                      selectedPaymentMethod === method.id
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : `${colorMode === 'dark' ? 'border-gray-600 hover:border-gray-500' : 'border-gray-200 hover:border-gray-300'}`
                    }`}
                    style={{
                      borderColor: selectedPaymentMethod === method.id ? 'var(--theme-primary)' : undefined,
                      backgroundColor: selectedPaymentMethod === method.id ? `${colorMode === 'dark' ? 'var(--theme-primary)' : 'var(--theme-primary)'}20` : undefined
                    }}
                  >
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-8 h-8 relative">
                        <Image
                          src={method.icon}
                          alt={method.name}
                          width={32}
                          height={32}
                          className="rounded-lg"
                        />
                      </div>
                      <span className={`text-xs font-medium transition-colors duration-200 ${colorMode === 'dark' ? 'text-white' : 'text-gray-900'} text-center leading-tight`}>
                        {method.name}
                      </span>
                      {/* 金额限制提示 */}
                      <div className="text-[10px] text-gray-500 dark:text-gray-400 text-center leading-tight">
                        ₱{method.minAmount.toLocaleString()}-{method.maxAmount.toLocaleString()}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
              
              
            </div>

            {/* Promotions - 优惠券样式 */}
            <div>
              <h2 className={`text-base font-semibold mb-3 transition-colors duration-200 ${colorMode === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                Promotions
              </h2>
              <div className="space-y-3">
                <div
                  className={`relative cursor-pointer transition-all duration-200 ${
                    selectedPromotion === 'topup-coupon'
                      ? 'scale-105'
                      : 'hover:scale-102'
                  }`}
                  onClick={() => setSelectedPromotion(selectedPromotion === 'topup-coupon' ? null : 'topup-coupon')}
                >
                  {/* 优惠券主体 */}
                  <div className={`relative overflow-hidden rounded-xl transition-all duration-200 ${
                    selectedPromotion === 'topup-coupon'
                      ? 'bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 shadow-lg'
                      : 'bg-gradient-to-r from-gray-100 via-gray-200 to-gray-300 dark:from-gray-700 dark:via-gray-600 dark:to-gray-500'
                  }`}>
                    
                    {/* 左侧内容区域 */}
                    <div className="flex items-center p-3 pr-20">
                      {/* 选择框 */}
                      <div className="flex-shrink-0 mr-3">
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                          selectedPromotion === 'topup-coupon'
                            ? 'border-white bg-white/20'
                            : 'border-gray-400 bg-white/50 dark:bg-gray-600/50'
                        }`}>
                          {selectedPromotion === 'topup-coupon' && (
                            <Check className="w-3 h-3 text-white" />
                          )}
                        </div>
                      </div>
                      
                      {/* 主要内容 */}
                      <div className="flex-1 min-w-0">
                        <p className={`text-xs font-medium transition-colors duration-200 ${
                          selectedPromotion === 'topup-coupon' ? 'text-white' : 'text-gray-700 dark:text-gray-300'
                        }`}>
                          Capped At ₱ 500
                        </p>
                        <p className={`text-xs transition-colors duration-200 ${
                          selectedPromotion === 'topup-coupon' ? 'text-white/80' : 'text-gray-600 dark:text-gray-400'
                        }`}>
                          3x turnover of deposited and bonus
                        </p>
                      </div>
                    </div>
                    
                    {/* 右侧优惠券效果 */}
                    <div className="absolute right-0 top-0 bottom-0 w-20 flex items-center justify-center">
                      {/* 锯齿边缘效果 */}
                      <div className="relative w-full h-full">
                        {/* 左侧锯齿 */}
                        <div className="absolute left-0 top-0 bottom-0 w-3">
                          <div className="w-full h-full flex flex-col">
                            {[...Array(8)].map((_, i) => (
                              <div
                                key={i}
                                className={`flex-1 ${
                                  i % 2 === 0 
                                    ? (selectedPromotion === 'topup-coupon' ? 'bg-white/20' : 'bg-gray-200 dark:bg-gray-600')
                                    : 'bg-transparent'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        
                        {/* 右侧内容 */}
                        <div className="absolute right-0 top-0 bottom-0 w-17 flex flex-col items-center justify-center">
                          <div className="text-center">
                            <div className={`text-xl font-bold transition-colors duration-200 ${
                              selectedPromotion === 'topup-coupon' ? 'text-white' : 'text-gray-800 dark:text-gray-200'
                            }`}>
                              15%
                            </div>
                            <div className={`text-xs transition-colors duration-200 ${
                              selectedPromotion === 'topup-coupon' ? 'text-white/80' : 'text-gray-600 dark:text-gray-400'
                            }`}>
                              Bonus
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Amount */}
            <div>
              <h2 className={`text-base font-semibold mb-3 transition-colors duration-200 ${colorMode === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                Payment Amount
              </h2>
             
              {/* Preset Amounts */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                {getDynamicPresetAmounts().map((amount) => (
                  <button
                    key={amount.value}
                    onClick={() => handlePresetAmountSelect(amount.value)}
                    className={`relative p-3 rounded-xl border-2 transition-all duration-200 hover:scale-105 active:scale-95 ${
                      selectedAmount === amount.value
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : `${colorMode === 'dark' ? 'border-gray-600 hover:border-gray-500' : 'border-gray-200 hover:border-gray-300'}`
                    }`}
                    style={{
                      borderColor: selectedAmount === amount.value ? 'var(--theme-primary)' : undefined,
                      backgroundColor: selectedAmount === amount.value ? `${colorMode === 'dark' ? 'var(--theme-primary)' : 'var(--theme-primary)'}20` : undefined
                    }}
                  >
                    <span className={`text-sm font-medium transition-colors duration-200 ${colorMode === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                      {amount.label}
                    </span>
                    {/* 只在选中Promotions时显示优惠比例 */}
                    {selectedPromotion && (
                      <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full animate-pulse">
                        15%
                      </div>
                    )}
                  </button>
                ))}
              </div>

              {/* Custom Amount Input with Clear Button */}
              <div className="space-y-2">
                <div className="relative">
                  <input
                    type="number"
                    placeholder={
                      selectedPaymentMethod 
                        ? `Enter Amount ₱ ${paymentMethods.find(m => m.id === selectedPaymentMethod)?.minAmount.toLocaleString()}-${paymentMethods.find(m => m.id === selectedPaymentMethod)?.maxAmount.toLocaleString()}`
                        : "Select payment method first"
                    }
                    value={customAmount}
                    onChange={(e) => handleCustomAmountChange(e.target.value)}
                    className={`w-full p-4 pr-12 rounded-xl border-2 transition-all duration-200 ${
                      amountError
                        ? 'border-red-500'
                        : `${colorMode === 'dark' ? 'border-gray-600 bg-gray-700 text-white' : 'border-gray-300 bg-white text-gray-900'}`
                    } focus:outline-none`}
                    style={{
                      borderColor: amountError ? '#ef4444' : 'var(--theme-primary)',
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = 'var(--theme-primary)';
                    }}
                    onBlur={(e) => {
                      if (!amountError) {
                        e.target.style.borderColor = colorMode === 'dark' ? '#374151' : '#d1d5db';
                      }
                    }}
                  />
                  {/* 清除按钮 */}
                  {customAmount && (
                    <button
                      onClick={handleClearAmount}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-200"
                    >
                      <RotateCcw className="w-4 h-4 text-gray-400" />
                    </button>
                  )}
                </div>
                {amountError && (
                  <p className="text-red-500 text-sm">{amountError}</p>
                )}
              </div>

              {/* 优惠金计算提示 */}
              {selectedPromotion && totalAmount > 0 && !amountError && (
                <div className="mt-3 p-3 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-xl border border-green-200 dark:border-green-800">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-green-800 dark:text-green-200">
                        Bonus Calculation
                      </p>
                      <p className="text-xs text-green-600 dark:text-green-400">
                        Deposit: ₱{totalAmount.toLocaleString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-green-600 dark:text-green-400">
                        +₱{calculateBonus().toLocaleString()}
                      </p>
                      <p className="text-xs text-green-500 dark:text-green-500">
                        Bonus
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={!selectedPaymentMethod || (!selectedAmount && !customAmount) || !!amountError}
              className="w-full py-4 rounded-xl text-white font-semibold shadow-lg backdrop-blur-lg transition-all duration-200 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ background: 'var(--theme-gradient)' }}
            >
              {activeTab === 'deposit' ? 'Deposit Now' : 'Withdraw Now'}
            </button>
            
            {/* 常驻文案 */}
            <p className="text-center text-xs text-gray-500 dark:text-gray-400 mt-3 leading-relaxed">
              Usually instant. If delayed over 5 mins, contact support.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Withdraw Content */}
            <div className={`p-6 rounded-2xl backdrop-blur-lg shadow-lg transition-colors duration-200 ${colorMode === 'dark' ? 'bg-gray-800/70' : 'bg-white/70'}`}>
              <div className="text-center">
                <CreditCard className={`w-12 h-12 mx-auto mb-4 transition-colors duration-200 ${colorMode === 'dark' ? 'text-gray-400' : 'text-gray-600'}`} />
                <h3 className={`text-lg font-semibold mb-2 transition-colors duration-200 ${colorMode === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                  Withdraw to Bank
                </h3>
                <p className={`text-sm transition-colors duration-200 ${colorMode === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  Withdraw your winnings to your bank account
                </p>
              </div>
            </div>

            {/* Bank Selection */}
            <div>
              <h2 className={`text-base font-semibold mb-3 transition-colors duration-200 ${colorMode === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                Select Bank
              </h2>
              <div className="space-y-3">
                {['BDO', 'BPI', 'Metrobank', 'UnionBank'].map((bank) => (
                  <button
                    key={bank}
                    className={`w-full p-4 rounded-xl border-2 transition-all duration-200 ${
                      selectedPaymentMethod === bank.toLowerCase()
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : `${colorMode === 'dark' ? 'border-gray-600 hover:border-gray-500' : 'border-gray-200 hover:border-gray-300'}`
                    }`}
                    style={{
                      borderColor: selectedPaymentMethod === bank.toLowerCase() ? 'var(--theme-primary)' : undefined,
                      backgroundColor: selectedPaymentMethod === bank.toLowerCase() ? `${colorMode === 'dark' ? 'var(--theme-primary)' : 'var(--theme-primary)'}20` : undefined
                    }}
                    onClick={() => setSelectedPaymentMethod(bank.toLowerCase())}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`font-medium transition-colors duration-200 ${colorMode === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                        {bank}
                      </span>
                      {selectedPaymentMethod === bank.toLowerCase() && (
                        <Check className="w-5 h-5" style={{ color: 'var(--theme-primary)' }} />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Amount Input for Withdraw */}
            <div>
              <h2 className={`text-base font-semibold mb-3 transition-colors duration-200 ${colorMode === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                Withdrawal Amount
              </h2>
              <input
                type="number"
                placeholder="Enter Amount"
                value={customAmount}
                onChange={(e) => handleCustomAmountChange(e.target.value)}
                className={`w-full p-4 rounded-xl border-2 transition-all duration-200 ${
                  amountError
                    ? 'border-red-500'
                    : `${colorMode === 'dark' ? 'border-gray-600 bg-gray-700 text-white' : 'border-gray-300 bg-white text-gray-900'}`
                } focus:outline-none`}
                style={{
                  borderColor: amountError ? '#ef4444' : 'var(--theme-primary)',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = 'var(--theme-primary)';
                }}
                onBlur={(e) => {
                  if (!amountError) {
                    e.target.style.borderColor = colorMode === 'dark' ? '#374151' : '#d1d5db';
                  }
                }}
              />
              {amountError && (
                <p className="text-red-500 text-sm mt-2">{amountError}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={!selectedPaymentMethod || !customAmount || !!amountError}
              className="w-full py-4 rounded-xl text-white font-semibold shadow-lg backdrop-blur-lg transition-all duration-200 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ background: 'var(--theme-gradient)' }}
            >
              Withdraw Now
            </button>
            
            {/* 常驻文案 */}
            <p className="text-center text-xs text-gray-500 dark:text-gray-400 mt-3 leading-relaxed">
              Usually instant. If delayed over 5 mins, contact support.
            </p>
          </div>
        )}
      </div>
    </div>
  );
} 