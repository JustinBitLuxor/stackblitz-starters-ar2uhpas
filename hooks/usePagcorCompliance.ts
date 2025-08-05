'use client';

import { useState, useEffect } from 'react';

export function usePagcorCompliance() {
  const [showComplianceModal, setShowComplianceModal] = useState(false);
  const [isComplianceChecked, setIsComplianceChecked] = useState(false);

  useEffect(() => {
    // Check if user has already accepted compliance
    const complianceAccepted = localStorage.getItem('pagcor-compliance-accepted');
    const complianceDate = localStorage.getItem('pagcor-compliance-date');

    if (complianceAccepted === 'true') {
      // User has previously accepted - no modal needed
      setShowComplianceModal(false);
    } else {
      // User has not accepted (either first visit or previously declined) - show modal
      setShowComplianceModal(true);
    }

    setIsComplianceChecked(true);
  }, []);

  const handleAccept = () => {
    // Store acceptance in localStorage
    localStorage.setItem('pagcor-compliance-accepted', 'true');
    localStorage.setItem('pagcor-compliance-date', new Date().toISOString());
    setShowComplianceModal(false);
    // User can now access the site normally
  };

  const handleDecline = () => {
    // Do NOT store decline in localStorage - allow user to return
    // Redirect to Google immediately
    window.location.href = 'https://www.google.com';
  };

  const resetCompliance = () => {
    // Clear compliance data (for testing purposes)
    localStorage.removeItem('pagcor-compliance-accepted');
    localStorage.removeItem('pagcor-compliance-date');
    setShowComplianceModal(true);
  };

  // Development-only function to check compliance status
  const getComplianceStatus = () => {
    const accepted = localStorage.getItem('pagcor-compliance-accepted');
    const date = localStorage.getItem('pagcor-compliance-date');
    return { accepted, date };
  };

  return {
    showComplianceModal,
    isComplianceChecked,
    handleAccept,
    handleDecline,
    resetCompliance,
    getComplianceStatus, // For development/testing
  };
} 