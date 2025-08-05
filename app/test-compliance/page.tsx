'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { usePagcorCompliance } from '@/hooks/usePagcorCompliance';

export default function TestCompliancePage() {
  const [showResetButton, setShowResetButton] = useState(false);
  const { getComplianceStatus, resetCompliance } = usePagcorCompliance();

  const handleResetCompliance = () => {
    resetCompliance();
    window.location.reload();
  };

  const checkComplianceStatus = () => {
    const status = getComplianceStatus();
    alert(`Compliance Status:\nAccepted: ${status.accepted}\nDate: ${status.date || 'Not set'}`);
    setShowResetButton(true);
  };

  const simulateFirstVisit = () => {
    localStorage.removeItem('pagcor-compliance-accepted');
    localStorage.removeItem('pagcor-compliance-date');
    window.location.reload();
  };

  const simulateAcceptedUser = () => {
    localStorage.setItem('pagcor-compliance-accepted', 'true');
    localStorage.setItem('pagcor-compliance-date', new Date().toISOString());
    window.location.reload();
  };

  const simulateDeclinedUserReturn = () => {
    // Remove any existing compliance data to simulate a declined user returning
    localStorage.removeItem('pagcor-compliance-accepted');
    localStorage.removeItem('pagcor-compliance-date');
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-4 text-center">
          PAGCOR Compliance Test
        </h1>
        
        <div className="space-y-4">
          <p className="text-gray-600 text-center">
            Test the PAGCOR compliance modal functionality with different scenarios.
          </p>
          
          <div className="space-y-3">
            <Button 
              onClick={checkComplianceStatus}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              Check Current Status
            </Button>
            
            <Button 
              onClick={simulateFirstVisit}
              className="w-full bg-green-600 hover:bg-green-700"
            >
              Simulate First Visit
            </Button>
            
            <Button 
              onClick={simulateAcceptedUser}
              className="w-full bg-purple-600 hover:bg-purple-700"
            >
              Simulate Accepted User
            </Button>
            
            <Button 
              onClick={simulateDeclinedUserReturn}
              className="w-full bg-orange-600 hover:bg-orange-700"
            >
              Simulate Declined User Returning
            </Button>
            
            {showResetButton && (
              <Button 
                onClick={handleResetCompliance}
                className="w-full bg-red-600 hover:bg-red-700"
              >
                Reset & Show Modal Again
              </Button>
            )}
            
            <Button 
              onClick={() => window.history.back()}
              className="w-full bg-gray-600 hover:bg-gray-700"
            >
              Go Back
            </Button>
          </div>
          
          <div className="mt-6 p-4 bg-gray-100 rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-2">Test Scenarios:</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• <strong>First Visit:</strong> Shows compliance modal</li>
              <li>• <strong>Accepted User:</strong> Normal site access (no modal)</li>
              <li>• <strong>Declined User Returning:</strong> Shows modal again</li>
              <li>• <strong>Reset:</strong> Clears cache and shows modal</li>
            </ul>
          </div>
          
          <div className="mt-4 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <h4 className="font-semibold text-yellow-800 mb-2">⚠️ New Logic:</h4>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>• <strong>Accept:</strong> Cached, no modal on return</li>
              <li>• <strong>Exit:</strong> Redirects to Google, NOT cached</li>
              <li>• <strong>Return after Exit:</strong> Shows modal again</li>
              <li>• Only acceptance is stored in localStorage</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
} 