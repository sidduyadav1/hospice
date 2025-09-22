import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle, XCircle, Clock, AlertCircle, Phone, MapPin } from 'lucide-react';

const HealthcareReferrals = () => {
  const [activeTab, setActiveTab] = useState('received');
  const { referrals, updateReferralStatus } = useApp();
  const [declineModal, setDeclineModal] = useState({ open: false, referralId: '' });

  const tabs = [
    { key: 'received', label: 'Referrals Received', count: referrals.received?.length || 0 },
    { key: 'sent', label: 'Referrals Sent', count: referrals.sent?.length || 0 },
    { key: 'network', label: 'Network Directory', count: null },
  ];

  const handleAcceptReferral = async (referralId: string) => {
    await updateReferralStatus(referralId, 'ACCEPTED');
  };

  const handleDeclineReferral = async (referralId: string, reason?: string) => {
    await updateReferralStatus(referralId, 'DECLINED', { reason });
    setDeclineModal({ open: false, referralId: '' });
  };

  const StatusBadge = ({ status }: { status: string }) => {
    const colors = {
      PENDING: 'bg-yellow-100 text-yellow-800',
      ACCEPTED: 'bg-green-100 text-green-800',
      DECLINED: 'bg-red-100 text-red-800',
    };
    
    const icons = {
      PENDING: Clock,
      ACCEPTED: CheckCircle,
      DECLINED: XCircle,
    };
    
    const Icon = icons[status as keyof typeof icons];
    
    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${colors[status as keyof typeof colors]}`}>
        <Icon className="h-3 w-3 mr-1" />
        {status}
      </span>
    );
  };

  const PriorityBadge = ({ priority }: { priority: string }) => {
    const colors = {
      low: 'bg-blue-100 text-blue-800',
      medium: 'bg-yellow-100 text-yellow-800',
      high: 'bg-red-100 text-red-800',
    };
    
    return (
      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${colors[priority as keyof typeof colors]}`}>
        {priority === 'high' && <AlertCircle className="h-3 w-3 mr-1" />}
        {priority.toUpperCase()}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Referral Management</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
          + Create New Referral
        </button>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.key
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.label}
              {tab.count !== null && (
                <span className="ml-2 bg-gray-100 text-gray-900 py-0.5 px-2.5 rounded-full text-xs">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'received' && (
        <ReceivedReferrals 
          referrals={referrals.received}
          onAccept={handleAcceptReferral}
          onDecline={(id) => setDeclineModal({ open: true, referralId: id })}
          StatusBadge={StatusBadge}
          PriorityBadge={PriorityBadge}
        />
      )}
      
      {activeTab === 'sent' && (
        <SentReferrals 
          referrals={referrals.sent}
          StatusBadge={StatusBadge}
          PriorityBadge={PriorityBadge}
        />
      )}
      
      {activeTab === 'network' && <NetworkDirectoryTab />}

      {/* Decline Modal */}
      {declineModal.open && (
        <DeclineModal 
          onClose={() => setDeclineModal({ open: false, referralId: '' })}
          onDecline={(reason) => handleDeclineReferral(declineModal.referralId, reason)}
        />
      )}
    </div>
  );
};

const ReceivedReferrals = ({ referrals, onAccept, onDecline, StatusBadge, PriorityBadge }: any) => {
  if (!referrals?.length) {
    return (
      <div className="bg-white p-12 rounded-lg shadow text-center">
        <p className="text-gray-500">No referrals received yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {referrals.map((referral: any) => (
        <div key={referral.id} className="bg-white p-6 rounded-lg shadow border hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <div className="flex items-center space-x-3 mb-3">
                <h3 className="text-lg font-medium text-gray-900">
                  {referral.patient.firstName} {referral.patient.lastName}
                </h3>
                <StatusBadge status={referral.status} />
                <PriorityBadge priority={referral.priority} />
              </div>
              
              <p className="text-sm text-gray-600 mb-4">
                Referred by <span className="font-medium">{referral.referringAgency.name}</span> • 
                {new Date(referral.createdAt).toLocaleDateString()}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="space-y-2">
                  <div>
                    <span className="font-medium text-gray-700">Diagnosis:</span>
                    <p className="text-gray-600">{referral.primaryDiagnosis}</p>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="h-4 w-4 text-gray-400" />
                    <span className="font-medium text-gray-700">Location:</span>
                    <span className="text-gray-600">{referral.currentLocation}</span>
                  </div>
                </div>
                {referral.emergencyContact && (
                  <div className="flex items-center space-x-1">
                    <Phone className="h-4 w-4 text-gray-400" />
                    <span className="font-medium text-gray-700">Emergency Contact:</span>
                    <span className="text-gray-600">{referral.emergencyContact}</span>
                  </div>
                )}
              </div>
            </div>
            
            {referral.status === 'PENDING' && (
              <div className="flex space-x-2">
                <button 
                  onClick={() => onAccept(referral.id)}
                  className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
                >
                  Accept
                </button>
                <button 
                  onClick={() => onDecline(referral.id)}
                  className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
                >
                  Decline
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

const SentReferrals = ({ referrals, StatusBadge, PriorityBadge }: any) => {
  if (!referrals?.length) {
    return (
      <div className="bg-white p-12 rounded-lg shadow text-center">
        <p className="text-gray-500">No referrals sent yet.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {referrals.map((referral: any) => (
        <div key={referral.id} className="bg-white p-6 rounded-lg shadow border">
          <div className="flex items-center space-x-3 mb-3">
            <h3 className="text-lg font-medium text-gray-900">
              {referral.patient.firstName} {referral.patient.lastName}
            </h3>
            <StatusBadge status={referral.status} />
            <PriorityBadge priority={referral.priority} />
          </div>
          
          <p className="text-sm text-gray-600 mb-4">
            Sent to <span className="font-medium">{referral.referringAgency.name}</span> • 
            {new Date(referral.createdAt).toLocaleDateString()}
          </p>
          
          <div className="text-sm text-gray-600">
            <span className="font-medium">Diagnosis:</span> {referral.primaryDiagnosis}
          </div>
        </div>
      ))}
    </div>
  );
};

const NetworkDirectoryTab = () => (
  <div className="bg-white p-6 rounded-lg shadow">
    <h2 className="text-xl font-semibold mb-4">Network Directory</h2>
    <p className="text-gray-600 mb-6">Connect with healthcare partners and manage your referral network.</p>
    
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {[
        { name: 'Regional Medical Center', type: 'Hospital', status: 'Connected' },
        { name: 'Heart Specialists Group', type: 'Specialty Clinic', status: 'Connected' },
        { name: 'Community Health Services', type: 'Primary Care', status: 'Pending' },
      ].map((partner) => (
        <div key={partner.name} className="border rounded-lg p-4">
          <h3 className="font-medium">{partner.name}</h3>
          <p className="text-sm text-gray-600">{partner.type}</p>
          <span className={`inline-block mt-2 px-2 py-1 rounded-full text-xs ${
            partner.status === 'Connected' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
          }`}>
            {partner.status}
          </span>
        </div>
      ))}
    </div>
  </div>
);

const DeclineModal = ({ onClose, onDecline }: any) => {
  const [reason, setReason] = useState('');

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-lg max-w-md w-full mx-4">
        <h3 className="text-lg font-semibold mb-4">Decline Referral</h3>
        <p className="text-gray-600 mb-4">Please provide a reason for declining this referral:</p>
        
        <textarea
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          className="w-full p-3 border rounded-md mb-4"
          rows={3}
          placeholder="Enter reason for declining..."
        />
        
        <div className="flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 hover:text-gray-800"
          >
            Cancel
          </button>
          <button
            onClick={() => onDecline(reason)}
            className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
          >
            Decline Referral
          </button>
        </div>
      </div>
    </div>
  );
};

export default HealthcareReferrals;