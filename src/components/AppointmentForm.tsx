import { useState } from 'react';
import type { FormEvent } from 'react';
import { CheckCircle } from 'lucide-react';

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  preferredDate: string;
  treatment: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  preferredDate?: string;
  treatment?: string;
}

export function AppointmentForm() {
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    preferredDate: '',
    treatment: '',
    message: '',
  });

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (formData.phone.replace(/\D/g, '').length < 10) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.preferredDate) {
      newErrors.preferredDate = 'Please select a preferred date';
    }

    if (!formData.treatment) {
      newErrors.treatment = 'Please select a treatment';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  if (submitted) {
    return (
      <div className="bg-pure-white rounded-3xl p-12 border border-light-stone shadow-[0_12px_48px_rgba(26,26,26,0.06)] text-center">
        <CheckCircle className="w-12 h-12 text-teal mx-auto mb-4" strokeWidth={1.5} />
        <h3 className="font-display text-2xl text-charcoal mb-3">Thank You!</h3>
        <p className="text-body text-warm-gray">
          We&apos;ve received your request and will contact you within 24 hours to confirm your appointment.
        </p>
      </div>
    );
  }

  const inputClass =
    'w-full bg-cream border border-light-stone rounded-xl px-4 py-3.5 text-body text-charcoal placeholder:text-warm-gray/60 transition-all duration-200 focus:border-teal focus:shadow-[0_0_0_3px_rgba(61,139,139,0.1)] focus:outline-none';

  const errorClass = 'border-error-red focus:border-error-red focus:shadow-[0_0_0_3px_rgba(196,91,91,0.1)]';

  return (
    <div className="bg-pure-white rounded-3xl p-8 md:p-12 border border-light-stone shadow-[0_12px_48px_rgba(26,26,26,0.06)]">
      <h3 className="font-display text-2xl text-charcoal mb-8">
        Request an Appointment
      </h3>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div>
          <label htmlFor="fullName" className="sr-only">
            Full Name
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            className={`${inputClass} ${errors.fullName ? errorClass : ''}`}
          />
          {errors.fullName && (
            <p className="text-caption text-error-red mt-1">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="sr-only">
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className={`${inputClass} ${errors.email ? errorClass : ''}`}
          />
          {errors.email && (
            <p className="text-caption text-error-red mt-1">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="sr-only">
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className={`${inputClass} ${errors.phone ? errorClass : ''}`}
          />
          {errors.phone && (
            <p className="text-caption text-error-red mt-1">{errors.phone}</p>
          )}
        </div>

        <div>
          <label htmlFor="preferredDate" className="sr-only">
            Preferred Date
          </label>
          <input
            id="preferredDate"
            name="preferredDate"
            type="date"
            value={formData.preferredDate}
            onChange={handleChange}
            className={`${inputClass} ${errors.preferredDate ? errorClass : ''}`}
          />
          {errors.preferredDate && (
            <p className="text-caption text-error-red mt-1">{errors.preferredDate}</p>
          )}
        </div>

        <div>
          <label htmlFor="treatment" className="sr-only">
            Treatment Interest
          </label>
          <select
            id="treatment"
            name="treatment"
            value={formData.treatment}
            onChange={handleChange}
            className={`${inputClass} ${errors.treatment ? errorClass : ''} appearance-none`}
          >
            <option value="">Select Treatment Interest</option>
            <option value="general">General Checkup</option>
            <option value="cosmetic">Cosmetic Consultation</option>
            <option value="implants">Dental Implants</option>
            <option value="orthodontics">Orthodontics</option>
            <option value="emergency">Emergency Care</option>
            <option value="other">Other</option>
          </select>
          {errors.treatment && (
            <p className="text-caption text-error-red mt-1">{errors.treatment}</p>
          )}
        </div>

        <div>
          <label htmlFor="message" className="sr-only">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={3}
            placeholder="Additional Message (optional)"
            value={formData.message}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-teal text-pure-white rounded-xl py-4 font-body font-medium text-base transition-all duration-300 ease-[cubic-bezier(0.25,0.1,0.25,1)] hover:bg-deep-teal"
        >
          Submit Request
        </button>

        <p className="text-caption text-warm-gray text-center">
          Your information is secure and will never be shared.
        </p>
      </form>
    </div>
  );
}
