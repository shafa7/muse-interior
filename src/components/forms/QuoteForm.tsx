// /src/components/forms/QuoteForm.tsx
'use client';

import { useState } from 'react';
import Input from '../ui/Input';
import Button from '../ui/Button';
import clsx from 'clsx';
import { CheckCircle } from 'lucide-react';

const QuoteForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    details: '',
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    // Clear validation error as user types
    if (errors[id]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[id];
        return newErrors;
      });
    }
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    let isValid = true;
    
    // --- Form Validation: No empty fields allowed ---
    Object.entries(formData).forEach(([key, value]) => {
      if (key !== 'phone' && !value.trim()) { // Phone can be optional, others required
        newErrors[key] = `The ${key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1').trim()} is required.`;
        isValid = false;
      }
    });

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      // --- Dummy Submission Logic (No backend/API call) ---
      console.log('Quote Request Data:', formData);
      
      // Show the popup success message
      setIsSubmitted(true);
      
      // Optionally reset form after a short delay
      setTimeout(() => {
        setFormData({ name: '', email: '', phone: '', projectType: '', details: '' });
        // Keep isSubmitted true until user closes it or we reset for fresh start
      }, 300); 
    }
  };

  // --- Success Popup Message ---
  const SuccessPopup = () => (
    <div className={clsx(
      "fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 transition-opacity duration-300",
      isSubmitted ? "opacity-100 visible" : "opacity-0 invisible"
    )}>
      <div className="bg-bg-light dark:bg-bg-dark p-10 rounded-xl shadow-2xl text-center max-w-sm transform transition-transform duration-300 scale-100">
        <CheckCircle className="h-16 w-16 text-primary mx-auto mb-4" />
        <h3 className="text-3xl font-serif font-bold mb-2">Success!</h3>
        <p className="text-lg mb-6">Thank you for submitting your quote request.</p>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          A MUSE representative will contact you shortly.
        </p>
        <Button onClick={() => setIsSubmitted(false)} variant="primary" className="mt-6">
          Close
        </Button>
      </div>
    </div>
  );

  return (
    <div className="w-full">
      <SuccessPopup />
      <form onSubmit={handleSubmit} className="w-full space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input 
            id="name"
            label="Your Full Name"
            value={formData.name}
            onChange={handleChange}
            error={errors.name}
          />
          <Input 
            id="email"
            label="Email Address"
            type="email"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input 
            id="phone"
            label="Phone Number (Optional)"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
          />
          <div>
            <label htmlFor="projectType" className="block text-sm font-medium mb-1">
              Type of Project
            </label>
            <select
              id="projectType"
              value={formData.projectType}
              onChange={handleChange}
              className={clsx(
                'w-full px-4 py-2 border rounded-md focus:ring-1 transition-colors duration-200',
                'bg-card-light dark:bg-card-dark text-text-light dark:text-text-dark',
                errors.projectType 
                  ? 'border-red-500 focus:border-red-500 focus:ring-red-500' 
                  : 'border-gray-300 dark:border-gray-700 focus:border-primary focus:ring-primary'
              )}
            >
              <option value="">-- Select a Project Type --</option>
              <option value="Residential Renovation">Residential Renovation</option>
              <option value="New Construction">New Construction</option>
              <option value="Commercial Space">Commercial Space</option>
              <option value="E-Design Consultation">E-Design Consultation</option>
            </select>
            {errors.projectType && <p className="text-sm text-red-500 mt-1">{errors.projectType}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="details" className="block text-sm font-medium mb-1">
            Project Details & Scope
          </label>
          <textarea
            id="details"
            rows={5}
            value={formData.details}
            onChange={handleChange}
            className={clsx(
                'w-full px-4 py-2 border rounded-md focus:ring-1 transition-colors duration-200',
                'bg-card-light dark:bg-card-dark text-text-light dark:text-text-dark',
                errors.details
                  ? 'border-red-500 focus:border-red-500 focus:ring-red-500' 
                  : 'border-gray-300 dark:border-gray-700 focus:border-primary focus:ring-primary'
              )}
          />
          {errors.details && <p className="text-sm text-red-500 mt-1">{errors.details}</p>}
        </div>
        
        <Button type="submit" variant="primary" fullWidth className="text-lg">
          Submit Quote Request
        </Button>
      </form>
    </div>
  );
};

export default QuoteForm;