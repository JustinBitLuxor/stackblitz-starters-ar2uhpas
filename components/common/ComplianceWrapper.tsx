'use client';

import { usePagcorCompliance } from '@/hooks/usePagcorCompliance';
import { PagcorComplianceModal } from './PagcorComplianceModal';

interface ComplianceWrapperProps {
  children: React.ReactNode;
}

export default function ComplianceWrapper({ children }: ComplianceWrapperProps) {
  const {
    showComplianceModal,
    isComplianceChecked,
    handleAccept,
    handleDecline,
  } = usePagcorCompliance();

  // Don't render anything until compliance is checked
  if (!isComplianceChecked) {
    return null;
  }

  return (
    <>
      {children}
      <PagcorComplianceModal
        isOpen={showComplianceModal}
        onAccept={handleAccept}
        onDecline={handleDecline}
      />
    </>
  );
} 