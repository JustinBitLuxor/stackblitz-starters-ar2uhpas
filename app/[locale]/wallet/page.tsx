"use client";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { CreditCard, Wallet as WalletIcon, Check, X, RotateCcw } from "lucide-react";
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/theme/ThemeProvider';
import { useLocale } from 'next-intl';
import Image from "next/image";

// 支付方式数据
const paymentMethods = [
  {
    id: 'gcash',
    name: 'GCash',
    icon: '/wallet/Gcash.png',
    minAmount: 100,
    maxAmount: 50000,
    processingTime: '5-15 minutes',
    fees: 'Free'
  },
  {
    id: 'union-bank',
    name: 'UnionBank',
    icon: '/wallet/union-bank.png',
    minAmount: 500,
    maxAmount: 100000,
    processingTime: '30-60 minutes',
    fees: '₱25-₱50'
  },
  {
    id: 'fortunepay',
    name: 'FortunePay',
    icon: '/wallet/FortunePay.png',
    minAmount: 200,
    maxAmount: 75000,
    processingTime: '10-30 minutes',
    fees: '₱20-₱100'
  },
  {
    id: 'grabpay',
    name: 'GrabPay',
    icon: '/wallet/grabpay.png',
    minAmount: 100,
    maxAmount: 25000,
    processingTime: '5-15 minutes',
    fees: 'Free'
  },
  {
    id: 'maya',
    name: 'Maya',
    icon: '/wallet/maya.jpg',
    minAmount: 100,
    maxAmount: 50000,
    processingTime: '5-15 minutes',
    fees: 'Free'
  },
  {
    id: 'banko',
    name: 'BanKo',
    icon: '/wallet/banko.png',
    minAmount: 300,
    maxAmount: 80000,
    processingTime: '15-45 minutes',
    fees: '₱15-₱75'
  },
  {
    id: 'voucher',
    name: 'Voucher',
    icon: '/wallet/voucher.png',
    minAmount: 50,
    maxAmount: 10000,
    processingTime: 'Instant',
    fees: '₱10-₱50'
  }
];

export default function WalletPage() {
  const router = useRouter();
  const { user, isLoggedIn, isLoading } = useAuth();
  const { theme, colorMode } = useTheme();
  const locale = useLocale();
  
  // 页面状态
  const [activeTab, setActiveTab] = useState('deposit');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('gcash');
  const [amount, setAmount] = useState('');
  const [selectedPromotion, setSelectedPromotion] = useState(null);

  // 模拟账户余额
  const accountBalance = 1250.50;

  // 检查登录状态
  useEffect(() => {
    if (!isLoading && !isLoggedIn) {
      router.push(`/${locale}/auth?mode=otp`);
    }
  }, [isLoading, isLoggedIn, router, locale]);

  // 如果正在加载，显示加载状态
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // 如果未登录，显示加载状态
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Redirecting...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-14">
      {/* Header */}
      <div className="px-4 py-3">
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-bold text-gray-900">Wallet</h1>
            
            {/* Tab切换器 */}
            <div className="flex p-0.5 rounded-lg bg-gray-100">
              <button
                onClick={() => setActiveTab('deposit')}
                className={`px-4 py-1.5 text-xs font-medium rounded-md transition-all duration-200 ${
                  activeTab === 'deposit'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                Deposit
              </button>
              <button
                onClick={() => setActiveTab('withdraw')}
                className={`px-4 py-1.5 text-xs font-medium rounded-md transition-all duration-200 ${
                  activeTab === 'withdraw'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-500 hover:text-gray-800'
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
              <h2 className="text-base font-semibold mb-3 text-gray-900">
                Payment Methods
              </h2>
              <div className="grid grid-cols-4 gap-2">
                {paymentMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setSelectedPaymentMethod(method.id)}
                    className={`p-2 rounded-xl border-2 transition-all duration-200 ${
                      selectedPaymentMethod === method.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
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
                      <span className="text-xs font-medium text-gray-900 text-center leading-tight">
                        {method.name}
                      </span>
                      <div className="text-[10px] text-gray-500 text-center leading-tight">
                        ₱{method.minAmount.toLocaleString()}-{method.maxAmount.toLocaleString()}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Promotions */}
            <div>
              <h2 className="text-base font-semibold mb-3 text-gray-900">
                Promotions
              </h2>
              <div
                className={`relative cursor-pointer transition-all duration-200 ${
                  selectedPromotion === 'topup-coupon' ? 'scale-105' : 'hover:scale-102'
                }`}
                onClick={() => setSelectedPromotion(selectedPromotion === 'topup-coupon' ? null : 'topup-coupon')}
              >
                <div className={`relative overflow-hidden rounded-xl transition-all duration-200 ${
                  selectedPromotion === 'topup-coupon'
                    ? 'bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 shadow-lg'
                    : 'bg-gradient-to-r from-gray-100 via-gray-200 to-gray-300'
                }`}>
                  <div className="flex items-center p-3 pr-20">
                    <div className="flex-shrink-0 mr-3">
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                        selectedPromotion === 'topup-coupon'
                          ? 'border-white bg-white/20'
                          : 'border-gray-400 bg-white/50'
                      }`}>
                        {selectedPromotion === 'topup-coupon' && (
                          <Check className="w-3 h-3 text-white" />
                        )}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-xs font-medium ${
                        selectedPromotion === 'topup-coupon' ? 'text-white' : 'text-gray-700'
                      }`}>
                        Capped At ₱ 500
                      </p>
                      <p className={`text-xs ${
                        selectedPromotion === 'topup-coupon' ? 'text-white/80' : 'text-gray-600'
                      }`}>
                        3x turnover of deposited and bonus
                      </p>
                    </div>
                  </div>
                  
                  <div className="absolute right-0 top-0 bottom-0 w-20 flex items-center justify-center">
                    <div className="text-center">
                      <div className={`text-xl font-bold ${
                        selectedPromotion === 'topup-coupon' ? 'text-white' : 'text-gray-800'
                      }`}>
                        15%
                      </div>
                      <div className={`text-xs ${
                        selectedPromotion === 'topup-coupon' ? 'text-white/80' : 'text-gray-600'
                      }`}>
                        Bonus
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Amount */}
            <div>
              <h2 className="text-base font-semibold mb-3 text-gray-900">
                Payment Amount
              </h2>
              
              {/* Quick Amounts */}
              <div className="grid grid-cols-3 gap-3 mb-4">
                {[100, 500, 1000, 2000, 5000, 10000].map((quickAmount) => (
                  <button
                    key={quickAmount}
                    onClick={() => setAmount(quickAmount.toString())}
                    className="relative p-3 rounded-xl border-2 border-gray-200 hover:border-gray-300 transition-all duration-200 hover:scale-105"
                  >
                    <span className="text-sm font-medium text-gray-900">
                      + {quickAmount.toLocaleString()}
                    </span>
                    {selectedPromotion && (
                      <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full animate-pulse">
                        15%
                      </div>
                    )}
                  </button>
                ))}
              </div>

              {/* Custom Amount Input */}
              <div className="relative">
                <input
                  type="number"
                  placeholder="Enter Amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full p-4 pr-12 rounded-xl border-2 border-gray-300 bg-white text-gray-900 focus:outline-none focus:border-blue-500"
                />
                {amount && (
                  <button
                    onClick={() => setAmount('')}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 rounded-full hover:bg-gray-100 transition-colors duration-200"
                  >
                    <RotateCcw className="w-4 h-4 text-gray-400" />
                  </button>
                )}
              </div>

              {/* Bonus Calculation */}
              {selectedPromotion && amount && parseFloat(amount) > 0 && (
                <div className="mt-3 p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-green-800">
                        Bonus Calculation
                      </p>
                      <p className="text-xs text-green-600">
                        Deposit: ₱{parseFloat(amount).toLocaleString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-green-600">
                        +₱{Math.min(parseFloat(amount) * 0.15, 500).toLocaleString()}
                      </p>
                      <p className="text-xs text-green-500">Bonus</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Submit Button */}
            <button
              disabled={!selectedPaymentMethod || !amount}
              className="w-full py-4 rounded-xl text-white font-semibold bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg transition-all duration-200 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Deposit Now
            </button>
            
            <p className="text-center text-xs text-gray-500 mt-3 leading-relaxed">
              Usually instant. If delayed over 5 mins, contact support.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Withdraw Content */}
            <div className="p-6 rounded-2xl bg-white shadow-lg">
              <div className="text-center">
                <CreditCard className="w-12 h-12 mx-auto mb-4 text-gray-600" />
                <h3 className="text-lg font-semibold mb-2 text-gray-900">
                  Withdraw to Bank
                </h3>
                <p className="text-sm text-gray-600">
                  Withdraw your winnings to your bank account
                </p>
              </div>
            </div>

            {/* Bank Selection */}
            <div>
              <h2 className="text-base font-semibold mb-3 text-gray-900">
                Select Bank
              </h2>
              <div className="space-y-3">
                {['BDO', 'BPI', 'Metrobank', 'UnionBank'].map((bank) => (
                  <button
                    key={bank}
                    className={`w-full p-4 rounded-xl border-2 transition-all duration-200 ${
                      selectedPaymentMethod === bank.toLowerCase()
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedPaymentMethod(bank.toLowerCase())}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-gray-900">{bank}</span>
                      {selectedPaymentMethod === bank.toLowerCase() && (
                        <Check className="w-5 h-5 text-blue-500" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Amount Input */}
            <div>
              <h2 className="text-base font-semibold mb-3 text-gray-900">
                Withdrawal Amount
              </h2>
              <input
                type="number"
                placeholder="Enter Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full p-4 rounded-xl border-2 border-gray-300 bg-white text-gray-900 focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Submit Button */}
            <button
              disabled={!selectedPaymentMethod || !amount}
              className="w-full py-4 rounded-xl text-white font-semibold bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 shadow-lg transition-all duration-200 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Withdraw Now
            </button>
            
            <p className="text-center text-xs text-gray-500 mt-3 leading-relaxed">
              Usually instant. If delayed over 5 mins, contact support.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}