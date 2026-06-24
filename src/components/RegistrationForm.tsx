import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';
import { FormData, FormErrors } from '../types';
import { validateForm, hasErrors } from '../utils/validation';
import { motion } from 'motion/react';

const COUNTRIES = ['India', 'USA', 'UK', 'Australia', 'Canada'];
const CITIES: Record<string, string[]> = {
  'India': ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai'],
  'USA': ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix'],
  'UK': ['London', 'Birmingham', 'Manchester', 'Glasgow', 'Newcastle'],
  'Australia': ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Adelaide'],
  'Canada': ['Toronto', 'Montreal', 'Vancouver', 'Calgary', 'Edmonton']
};

const LOCAL_STORAGE_KEY = 'registrationFormData';

const DEFAULT_FORM_DATA: FormData = {
  firstName: '',
  lastName: '',
  username: '',
  email: '',
  password: '',
  countryCode: '+91',
  phoneNo: '',
  country: '',
  city: '',
  pan: '',
  aadhaar: ''
};

export default function RegistrationForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<FormData>(() => {
    const savedData = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedData) {
      try {
        return JSON.parse(savedData);
      } catch (e) {
        console.error('Failed to parse form data from local storage', e);
      }
    }
    return DEFAULT_FORM_DATA;
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(formData));
  }, [formData]);

  useEffect(() => {
    const currentErrors = validateForm(formData);
    setErrors(currentErrors);
    setIsFormValid(!hasErrors(currentErrors));
  }, [formData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    
    // Auto capitalize PAN
    const processedValue = name === 'pan' ? value.toUpperCase() : value;
    
    setFormData(prev => {
      const newData = { ...prev, [name]: processedValue };
      // Reset city if country changes
      if (name === 'country') {
        newData.city = '';
      }
      return newData;
    });
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    setTouched(prev => ({ ...prev, [e.target.name]: true }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const currentErrors = validateForm(formData);
    if (hasErrors(currentErrors)) {
      // Mark all as touched to show errors
      const allTouched = Object.keys(formData).reduce((acc, key) => ({ ...acc, [key]: true }), {});
      setTouched(allTouched);
      return;
    }
    
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    navigate('/success', { state: { formData } });
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset the form? All your progress will be lost.')) {
      setFormData(DEFAULT_FORM_DATA);
      setTouched({});
      setErrors({});
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    }
  };

  const ErrorMessage = ({ name }: { name: keyof FormErrors }) => {
    if (!touched[name] || !errors[name]) return null;
    return (
      <motion.p 
        initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}
        className="text-red-500 text-xs mt-1 flex items-center gap-1"
      >
        <AlertCircle className="w-3 h-3" />
        {errors[name]}
      </motion.p>
    );
  };

  const inputClass = (name: keyof FormErrors) => {
    const base = "w-full px-3 py-2 border rounded-md outline-none transition-colors duration-200";
    if (touched[name] && errors[name]) {
      return `${base} border-red-500 bg-red-50 focus:border-red-500 focus:ring-1 focus:ring-red-500`;
    }
    return `${base} border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 hover:border-gray-400 focus:bg-white bg-gray-50/50`;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center font-sans tracking-tight">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }} 
        animate={{ opacity: 1, scale: 1 }} 
        transition={{ duration: 0.4 }}
        className="max-w-2xl w-full space-y-8 bg-white p-8 rounded-2xl shadow-xl border border-gray-100"
      >
        <div>
          <h2 className="text-center text-3xl font-semibold text-gray-900 tracking-tight">Create an account</h2>
          <p className="mt-2 text-center text-sm text-gray-500">
            Please fill in your details to register
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
            
            {/* First Name */}
            <div>
              <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
              <input
                id="firstName" name="firstName" type="text"
                value={formData.firstName} onChange={handleChange} onBlur={handleBlur}
                className={inputClass('firstName')}
                placeholder="John"
              />
              <ErrorMessage name="firstName" />
            </div>

            {/* Last Name */}
            <div>
              <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
              <input
                id="lastName" name="lastName" type="text"
                value={formData.lastName} onChange={handleChange} onBlur={handleBlur}
                className={inputClass('lastName')}
                placeholder="Doe"
              />
              <ErrorMessage name="lastName" />
            </div>

            {/* Username */}
            <div className="sm:col-span-2">
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">Username</label>
              <input
                id="username" name="username" type="text"
                value={formData.username} onChange={handleChange} onBlur={handleBlur}
                className={inputClass('username')}
                placeholder="johndoe123"
              />
              <ErrorMessage name="username" />
            </div>

            {/* Email */}
            <div className="sm:col-span-2">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email address</label>
              <input
                id="email" name="email" type="email"
                value={formData.email} onChange={handleChange} onBlur={handleBlur}
                className={inputClass('email')}
                placeholder="john@example.com"
              />
              <ErrorMessage name="email" />
            </div>

            {/* Password */}
            <div className="sm:col-span-2 relative">
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <div className="relative">
                <input
                  id="password" name="password" 
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password} onChange={handleChange} onBlur={handleBlur}
                  className={inputClass('password')}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 focus:outline-none"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
              <ErrorMessage name="password" />
            </div>

            {/* Phone No */}
            <div className="sm:col-span-2">
               <label htmlFor="phoneNo" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
               <div className="flex gap-2">
                 <select
                   name="countryCode"
                   value={formData.countryCode}
                   onChange={handleChange}
                   className="w-24 px-2 py-2 border border-gray-300 rounded-md bg-gray-50 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                 >
                   <option value="+91">+91 (IN)</option>
                   <option value="+1">+1 (US)</option>
                   <option value="+44">+44 (UK)</option>
                   <option value="+61">+61 (AU)</option>
                   <option value="+1">+1 (CA)</option>
                 </select>
                 <div className="flex-1">
                   <input
                     id="phoneNo" name="phoneNo" type="tel"
                     value={formData.phoneNo} onChange={handleChange} onBlur={handleBlur}
                     className={inputClass('phoneNo')}
                     placeholder="9876543210"
                     maxLength={10}
                   />
                 </div>
               </div>
               <ErrorMessage name="phoneNo" />
            </div>

            {/* Country */}
            <div>
              <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1">Country</label>
              <select
                id="country" name="country"
                value={formData.country} onChange={handleChange} onBlur={handleBlur}
                className={inputClass('country')}
              >
                <option value="" disabled>Select Country</option>
                {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <ErrorMessage name="country" />
            </div>

            {/* City */}
            <div>
              <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-1">City</label>
              <select
                id="city" name="city"
                value={formData.city} onChange={handleChange} onBlur={handleBlur}
                className={inputClass('city')}
                disabled={!formData.country}
              >
                <option value="" disabled>Select City</option>
                {formData.country && CITIES[formData.country]?.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <ErrorMessage name="city" />
            </div>

            {/* PAN Card */}
            <div>
              <label htmlFor="pan" className="block text-sm font-medium text-gray-700 mb-1">PAN Number</label>
              <input
                id="pan" name="pan" type="text"
                value={formData.pan} onChange={handleChange} onBlur={handleBlur}
                className={inputClass('pan')}
                placeholder="ABCDE1234F"
                maxLength={10}
              />
              <ErrorMessage name="pan" />
            </div>

            {/* Aadhaar */}
            <div>
              <label htmlFor="aadhaar" className="block text-sm font-medium text-gray-700 mb-1">Aadhaar Number</label>
              <input
                id="aadhaar" name="aadhaar" type="text"
                value={formData.aadhaar} onChange={handleChange} onBlur={handleBlur}
                className={inputClass('aadhaar')}
                placeholder="1234 5678 9012"
                maxLength={12}
              />
              <ErrorMessage name="aadhaar" />
            </div>

          </div>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={handleReset}
              className="w-1/3 flex justify-center py-3 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200"
            >
              Reset
            </button>
            <button
              type="submit"
              disabled={!isFormValid}
              className="w-2/3 flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              Submit Registration
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
