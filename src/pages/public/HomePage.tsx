import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Users, Shield, ArrowRight } from 'lucide-react';

const PublicPortal = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900">CareConnect</span>
            </div>
            <div className="flex space-x-4">
              <Link 
                to="/login" 
                className="text-gray-600 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium"
              >
                Professional Login
              </Link>
              <Link 
                to="/submit" 
                className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
              >
                Submit Referral
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl">
            Seamless Healthcare
            <span className="text-blue-600 block">Referral Management</span>
          </h1>
          <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
            Connecting patients, families, and healthcare providers through our comprehensive referral platform. Submit referrals publicly or manage your professional network.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/submit" 
              className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-blue-700 flex items-center justify-center"
            >
              Submit a Referral <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link 
              to="/register" 
              className="bg-white text-blue-600 border-2 border-blue-600 px-8 py-4 rounded-lg text-lg font-medium hover:bg-blue-50 flex items-center justify-center"
            >
              Join as Provider
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-md">
            <Users className="h-12 w-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold mb-4">Public Referrals</h3>
            <p className="text-gray-600">
              Anyone can submit referral requests for hospice and healthcare services without requiring an account.
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-xl shadow-md">
            <Shield className="h-12 w-12 text-green-600 mb-4" />
            <h3 className="text-xl font-semibold mb-4">Professional Network</h3>
            <p className="text-gray-600">
              Healthcare professionals can manage inter-agency referrals, track statuses, and build provider networks.
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-xl shadow-md">
            <Heart className="h-12 w-12 text-red-600 mb-4" />
            <h3 className="text-xl font-semibold mb-4">Compassionate Care</h3>
            <p className="text-gray-600">
              Streamlined processes ensure patients receive the right care at the right time with dignity and support.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PublicPortal;