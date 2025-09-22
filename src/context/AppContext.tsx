import React, { createContext, useContext, useState } from 'react';

interface Referral {
  id: string;
  patient: {
    firstName: string;
    lastName: string;
    dob?: string;
    phone?: string;
  };
  primaryDiagnosis: string;
  currentLocation: string;
  emergencyContact?: string;
  priority: 'low' | 'medium' | 'high';
  status: 'PENDING' | 'ACCEPTED' | 'DECLINED';
  referringAgency: {
    name: string;
  };
  createdAt: string;
}

interface AppContextType {
  referrals: {
    sent: Referral[];
    received: Referral[];
  };
  createReferral: (data: any) => Promise<void>;
  updateReferralStatus: (id: string, status: string, meta?: any) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [referrals, setReferrals] = useState({
    sent: [
      {
        id: '1',
        patient: { firstName: 'John', lastName: 'Smith' },
        primaryDiagnosis: 'Terminal cancer, stage 4',
        currentLocation: 'Memorial Hospital',
        priority: 'high' as const,
        status: 'ACCEPTED' as const,
        referringAgency: { name: 'City General Hospital' },
        createdAt: '2025-01-27T10:00:00Z'
      }
    ],
    received: [
      {
        id: '2',
        patient: { firstName: 'Mary', lastName: 'Johnson' },
        primaryDiagnosis: 'End-stage COPD',
        currentLocation: 'Patient Home',
        emergencyContact: 'Daughter: (555) 123-4567',
        priority: 'medium' as const,
        status: 'PENDING' as const,
        referringAgency: { name: 'Regional Medical Center' },
        createdAt: '2025-01-27T14:30:00Z'
      },
      {
        id: '3',
        patient: { firstName: 'Robert', lastName: 'Davis' },
        primaryDiagnosis: 'Advanced heart failure',
        currentLocation: 'Sunset Care Facility',
        emergencyContact: 'Son: (555) 987-6543',
        priority: 'high' as const,
        status: 'PENDING' as const,
        referringAgency: { name: 'Heart Specialists Group' },
        createdAt: '2025-01-27T16:15:00Z'
      }
    ]
  });

  const createReferral = async (data: any) => {
    const newReferral = {
      id: Date.now().toString(),
      ...data,
      status: 'PENDING' as const,
      createdAt: new Date().toISOString()
    };
    
    setReferrals(prev => ({
      ...prev,
      sent: [...prev.sent, newReferral]
    }));
  };

  const updateReferralStatus = async (id: string, status: string, meta?: any) => {
    setReferrals(prev => ({
      ...prev,
      received: prev.received.map(ref => 
        ref.id === id ? { ...ref, status: status as any } : ref
      )
    }));
  };

  return (
    <AppContext.Provider value={{ referrals, createReferral, updateReferralStatus }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};