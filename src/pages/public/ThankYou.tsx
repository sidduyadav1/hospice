import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Heart, Home } from 'lucide-react';

const ThankYou = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-3xl mx-auto px-4 py-6">
          <div className="flex items-center space-x-2">
            <Heart className="h-6 w-6 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">CareConnect</span>
          </div>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-4 py-16">
        <div className="bg-white rounded-lg shadow-lg p-12 text-center">
          <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-6" />
          
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Thank You for Your Submission
          </h1>
          
          <p className="text-lg text-gray-600 mb-8">
            Your referral request has been successfully submitted. Our team will review the information and contact the designated contact person within 24 hours.
          </p>

          <div className="bg-blue-50 rounded-lg p-6 mb-8">
            <h2 className="text-lg font-semibold text-blue-900 mb-4">What happens next?</h2>
            <ul className="text-left space-y-3 text-blue-800">
              <li className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                <span>We will review your referral within 2-4 hours</span>
              </li>
              <li className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                <span>A care coordinator will contact you to discuss next steps</span>
              </li>
              <li className="flex items-start space-x-2">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                <span>If urgent, we prioritize immediate response within 1 hour</span>
              </li>
            </ul>
          </div>

          <div className="border-t pt-8">
            <p className="text-sm text-gray-500 mb-6">
              If you have any immediate questions or concerns, please call our 24/7 hotline at{' '}
              <span className="font-semibold text-gray-900">(555) CARE-NOW</span>
            </p>
            
            <Link 
              to="/" 
              className="inline-flex items-center bg-blue-600 text-white px-6 py-3 rounded-md font-medium hover:bg-blue-700 transition-colors"
            >
              <Home className="h-5 w-5 mr-2" />
              Return to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThankYou;