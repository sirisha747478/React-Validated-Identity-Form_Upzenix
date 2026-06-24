import React from 'react';
import { useLocation, Navigate, Link } from 'react-router-dom';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import { FormData } from '../types';
import { motion } from 'motion/react';

export default function SuccessPage() {
  const location = useLocation();
  const formData = location.state?.formData as FormData;

  if (!formData) {
    return <Navigate to="/" replace />;
  }

  const DataRow = ({ label, value }: { label: string, value: string }) => (
    <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
      <dt className="text-sm font-medium text-gray-500">{label}</dt>
      <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{value}</dd>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        className="max-w-3xl w-full"
      >
        <div className="bg-white shadow overflow-hidden sm:rounded-xl border border-gray-100">
          <div className="px-4 py-5 sm:px-6 flex flex-col items-center justify-center text-center border-b border-gray-200 bg-green-50/50">
            <CheckCircle className="h-12 w-12 text-green-500 mb-4" />
            <h3 className="text-2xl leading-6 font-semibold text-gray-900 tracking-tight">Registration Successful</h3>
            <p className="mt-2 max-w-2xl text-sm text-gray-500">
              Your details have been recorded safely.
            </p>
          </div>
          
          <div className="border-t border-gray-200 px-4 py-5 sm:p-0">
            <dl className="sm:divide-y sm:divide-gray-200">
              <DataRow label="Full Name" value={`${formData.firstName} ${formData.lastName}`} />
              <DataRow label="Username" value={formData.username} />
              <DataRow label="Email Address" value={formData.email} />
              <DataRow label="Phone Number" value={`${formData.countryCode} ${formData.phoneNo}`} />
              <DataRow label="Location" value={`${formData.city}, ${formData.country}`} />
              <DataRow label="PAN Number" value={formData.pan} />
              <DataRow label="Aadhaar Number" value={formData.aadhaar.replace(/(\d{4})/g, '$1 ').trim()} />
            </dl>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 px-6 py-3 border border-transparent text-base font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Register Another User
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
