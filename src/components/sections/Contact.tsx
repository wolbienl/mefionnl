import { motion, AnimatePresence } from 'framer-motion';
import { useState, type FormEvent, type ChangeEvent } from 'react';
import { MapPinIcon, PhoneIcon, MailIcon, ClockIcon, CheckCircleIcon } from '../ui/Icons';

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export const Contact = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Naam is verplicht';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'E-mail is verplicht';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Ongeldig e-mailadres';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Telefoonnummer is verplicht';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Bericht is verplicht';
    } else if (formData.message.length < 10) {
      newErrors.message = 'Bericht moet minimaal 10 karakters bevatten';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSuccess(true);

    // Reset form after success
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', company: '', message: '' });
      setIsSuccess(false);
    }, 3000);
  };

  return (
    <section id="contact" className="relative py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div className="relative">
                <motion.label
                  htmlFor="name"
                  className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                    focusedField === 'name' || formData.name
                      ? 'top-2 text-xs text-primary'
                      : 'top-5 text-base text-gray-400'
                  }`}
                >
                  Naam *
                </motion.label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  className={`w-full bg-white border ${
                    errors.name ? 'border-red-500' : 'border-gray-300'
                  } rounded-lg px-4 pt-7 pb-3 text-gray-900 focus:border-primary focus:outline-none transition-colors`}
                />
                <AnimatePresence>
                  {errors.name && (
                    <motion.span
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="text-red-500 text-sm mt-1 block"
                    >
                      {errors.name}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>

              {/* Email Field */}
              <div className="relative">
                <motion.label
                  htmlFor="email"
                  className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                    focusedField === 'email' || formData.email
                      ? 'top-2 text-xs text-primary'
                      : 'top-5 text-base text-gray-400'
                  }`}
                >
                  E-mail *
                </motion.label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  className={`w-full bg-white border ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  } rounded-lg px-4 pt-7 pb-3 text-gray-900 focus:border-primary focus:outline-none transition-colors`}
                />
                <AnimatePresence>
                  {errors.email && (
                    <motion.span
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="text-red-500 text-sm mt-1 block"
                    >
                      {errors.email}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>

              {/* Phone Field */}
              <div className="relative">
                <motion.label
                  htmlFor="phone"
                  className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                    focusedField === 'phone' || formData.phone
                      ? 'top-2 text-xs text-primary'
                      : 'top-5 text-base text-gray-400'
                  }`}
                >
                  Telefoonnummer *
                </motion.label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('phone')}
                  onBlur={() => setFocusedField(null)}
                  className={`w-full bg-white border ${
                    errors.phone ? 'border-red-500' : 'border-gray-300'
                  } rounded-lg px-4 pt-7 pb-3 text-gray-900 focus:border-primary focus:outline-none transition-colors`}
                />
                <AnimatePresence>
                  {errors.phone && (
                    <motion.span
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="text-red-500 text-sm mt-1 block"
                    >
                      {errors.phone}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>

              {/* Company Field (Optional) */}
              <div className="relative">
                <motion.label
                  htmlFor="company"
                  className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                    focusedField === 'company' || formData.company
                      ? 'top-2 text-xs text-primary'
                      : 'top-5 text-base text-gray-400'
                  }`}
                >
                  Bedrijfsnaam
                </motion.label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('company')}
                  onBlur={() => setFocusedField(null)}
                  className="w-full bg-white border border-gray-300 rounded-lg px-4 pt-7 pb-3 text-gray-900 focus:border-primary focus:outline-none transition-colors"
                />
              </div>

              {/* Message Field */}
              <div className="relative">
                <motion.label
                  htmlFor="message"
                  className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                    focusedField === 'message' || formData.message
                      ? 'top-2 text-xs text-primary'
                      : 'top-5 text-base text-gray-400'
                  }`}
                >
                  Bericht *
                </motion.label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  rows={5}
                  className={`w-full bg-white border ${
                    errors.message ? 'border-red-500' : 'border-gray-300'
                  } rounded-lg px-4 pt-7 pb-3 text-gray-900 focus:border-primary focus:outline-none transition-colors resize-none`}
                />
                <AnimatePresence>
                  {errors.message && (
                    <motion.span
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="text-red-500 text-sm mt-1 block"
                    >
                      {errors.message}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting || isSuccess}
                className={`w-full py-4 rounded-full font-semibold text-white transition-all ${
                  isSuccess
                    ? 'bg-accent-green'
                    : 'bg-primary hover:bg-primary-dark'
                } disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden`}
                whileHover={{ scale: isSuccess ? 1 : 1.02 }}
                whileTap={{ scale: isSuccess ? 1 : 0.98 }}
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center gap-2">
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                    />
                    Versturen...
                  </span>
                ) : isSuccess ? (
                  <span className="flex items-center justify-center gap-2">
                    <CheckCircleIcon size={20} /> Bericht Verzonden!
                  </span>
                ) : (
                  'Verstuur Bericht'
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            {/* Info Cards */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-2xl p-8 border border-gray-200 shadow-md hover:shadow-xl transition-all"
            >
              <div className="text-primary mb-4"><MapPinIcon size={36} /></div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 font-heading">Adres</h3>
              <p className="text-gray-600">
                Mefion Instrumentmakerij<br />
                Industrieweg 123<br />
                1234 AB Plaats<br />
                Nederland
              </p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-2xl p-8 border border-gray-200 shadow-md hover:shadow-xl transition-all"
            >
              <div className="text-primary mb-4"><PhoneIcon size={36} /></div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 font-heading">Telefoon</h3>
              <a href="tel:+31123456789" className="text-gray-600 hover:text-primary transition-colors">
                +31 (0)12 345 6789
              </a>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-2xl p-8 border border-gray-200 shadow-md hover:shadow-xl transition-all"
            >
              <div className="text-primary mb-4"><MailIcon size={36} /></div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 font-heading">E-mail</h3>
              <a href="mailto:info@mefion.nl" className="text-gray-600 hover:text-primary transition-colors">
                info@mefion.nl
              </a>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-2xl p-8 border border-gray-200 shadow-md hover:shadow-xl transition-all"
            >
              <div className="text-primary mb-4"><ClockIcon size={36} /></div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 font-heading">Openingstijden</h3>
              <div className="text-gray-600 space-y-1">
                <p>Maandag - Vrijdag: 08:00 - 17:00</p>
                <p className="text-primary font-semibold">Productie: 24/7</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Confetti Animation on Success */}
      <AnimatePresence>
        {isSuccess && (
          <div className="fixed inset-0 pointer-events-none z-50">
            {Array.from({ length: 50 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  x: Math.random() * window.innerWidth,
                  y: -20,
                  rotate: 0
                }}
                animate={{
                  y: window.innerHeight + 20,
                  rotate: 360,
                  opacity: [1, 1, 0]
                }}
                transition={{
                  duration: 2 + Math.random() * 2,
                  ease: "linear"
                }}
                className="absolute w-2 h-2 bg-primary rounded-full"
              />
            ))}
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

