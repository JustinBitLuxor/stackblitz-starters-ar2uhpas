'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Check, AlertTriangle } from 'lucide-react';

interface PagcorComplianceModalProps {
  isOpen: boolean;
  onAccept: () => void;
  onDecline: () => void;
}

export function PagcorComplianceModal({ isOpen, onAccept, onDecline }: PagcorComplianceModalProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => setIsVisible(true), 100);
      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
    }
  }, [isOpen]);

  const handleAccept = () => {
    onAccept();
  };

  const handleDecline = () => {
    onDecline();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 animate-fadeIn">
      <div className={`w-full max-w-[430px] mx-4 bg-white rounded-2xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl overflow-hidden transition-all duration-300 ${
        isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
      }`}>
        {/* Header */}
        <div className="flex items-center justify-center p-3 bg-white border-b border-gray-100">
          <Image
            src="/images/king_logo/king-0.png"
            alt="KING.VIP"
            width={100}
            height={100}
            className="w-20 h-20"
          />
        </div>

        {/* Content */}
        <div className="p-4 space-y-2.5 max-h-[60vh] overflow-y-auto">
          {/* Main Title */}
          <div className="text-left mb-2.5">
            <h2 className="text-xs font-bold text-gray-900 leading-tight">
              The following are <span className="text-red-600">NOT ALLOWED</span> to register and/or play:
            </h2>
          </div>

          {/* Restricted List */}
          <div className="space-y-1">
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-2.5 bg-red-500 rounded-full mt-1.5 flex-shrink-0"></div>
              <p className="text-xs text-gray-700 leading-relaxed">
                Government Official or employee connected directly with the operation of the Government or any of its agencies.
              </p>
            </div>
            
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-2.5 bg-red-500 rounded-full mt-1.5 flex-shrink-0"></div>
              <p className="text-xs text-gray-700 leading-relaxed">
                Members of the Armed Forces of the Philippines, including the Army, Navy, Air Force, or the Philippine National Police.
              </p>
            </div>
            
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-2.5 bg-red-500 rounded-full mt-1.5 flex-shrink-0"></div>
              <p className="text-xs text-gray-700 leading-relaxed">
                Persons under 21 years of age.
              </p>
            </div>
            
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-2.5 bg-red-500 rounded-full mt-1.5 flex-shrink-0"></div>
              <p className="text-xs text-gray-700 leading-relaxed">
                Persons included in the PAGCOR's National Database of Restricted Persons (NDRP).
              </p>
            </div>
            
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-2.5 bg-red-500 rounded-full mt-1.5 flex-shrink-0"></div>
              <p className="text-xs text-gray-700 leading-relaxed">
                Gaming Employment License (GEL) holder.
              </p>
            </div>
          </div>

          {/* Legal Notices */}
          <div className="space-y-2 mt-2.5">
            <div className="p-2 bg-yellow-50 rounded-lg border border-yellow-200">
              <div className="flex items-start gap-1.5">
                <AlertTriangle className="w-3 h-3 text-yellow-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-yellow-800 mb-0.5 text-xs">NOTICE OF FORFEITURE</h4>
                  <p className="text-xs text-yellow-700 leading-relaxed">
                    Funds or credits in the account of player who is found ineligible to play shall mean forfeiture of said funds/credits in favor of the Government.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="p-2 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-start gap-1.5">
                <Check className="w-3 h-3 text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-blue-800 mb-0.5 text-xs">RESPONSIBLE GAMING REMINDER</h4>
                  <p className="text-xs text-blue-700 leading-relaxed">
                    Refrain from playing online games in open and public places.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Terms Agreement */}
          <div className="text-center mt-2 p-2 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-600">
              By accepting, you agree to our{' '}
              <a href="/terms" className="text-orange-500 font-medium hover:underline">
                Terms of Use and Privacy Policy
              </a>
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="p-3">
          <div className="flex gap-3 mb-2">
            <button
              onClick={handleDecline}
              className="flex-1 py-2 px-4 bg-white text-gray-700 border border-orange-500 rounded-lg font-medium hover:bg-orange-50 transition-colors"
            >
              Exit
            </button>
            <button
              onClick={handleAccept}
              className="flex-1 py-2 px-4 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 transition-colors"
            >
              Accept
            </button>
          </div>
          
          {/* Compliance Logos */}
          <div className="flex items-center justify-center gap-6">
            <Image
              src="/images/footer/Responsible Gaming/pagcor.webp"
              alt="PAGCOR"
              width={80}
              height={20}
              className="w-20 h-5"
            />
            <Image
              src="/images/footer/Responsible Gaming/21_age.webp"
              alt="Age 21+"
              width={80}
              height={20}
              className="w-20 h-5"
            />
          </div>
        </div>
      </div>
    </div>
  );
} 