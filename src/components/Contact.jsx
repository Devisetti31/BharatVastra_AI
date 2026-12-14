import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Instagram,
  Facebook,
  Twitter,
  Youtube
} from 'lucide-react';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  message: ''
};

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const validateForm = () => {
    const nextErrors = {};

    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Full Name is required.';
    } else if (formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter at least 2 characters.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      nextErrors.email = 'Email Address is required.';
    } else if (!emailRegex.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address (e.g., ananya@example.com).';
    }

    const digitsOnly = formData.phone.replace(/[\s\-+()]/g, '');
    if (!formData.phone.trim()) {
      nextErrors.phone = 'Phone Number is required.';
    } else if (!/^\d{10,13}$/.test(digitsOnly)) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }

    if (!formData.subject.trim()) {
      nextErrors.subject = 'Subject is required.';
    }

    if (!formData.message.trim()) {
      nextErrors.message = 'Message is required.';
    } else if (formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setSubmittedData({ ...formData });
      setFormData(INITIAL_FORM);
      setErrors({});
    }
  };

  return (
    <section
      id="contact"
      className="py-16 lg:py-20 bg-[#FFF4DF]"
    >
      <div className="bv-container">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="bv-eyebrow uppercase text-[#B32632] block mb-2">
            We Would Love to Hear From You
          </span>
          <h2 className="bv-h2 text-[#292522] mb-3">
            Contact Bharat Vastra
          </h2>
          <p className="bv-body text-[#5C534C]">
            Have questions about bridal customization, bulk family festive orders, or sizing? Reach out to our Jaipur flagship concierge team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Business Information & Social Links */}
              <div className="lg:col-span-5 bg-white text-[#292522] rounded-2xl p-6 sm:p-8 border-2 border-[#B32632]/25 shadow-sm">
                <span className="bv-badge uppercase text-[#B32632] block mb-2 font-semibold tracking-wider">
                  Flagship Store &amp; Concierge
                </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#292522] mb-4">
                    Visit or Connect With Us
                  </h3>
                    <p className="bv-body-secondary text-[#5C534C] mb-8">
                      Experience our handwoven silk sarees, royal sherwanis, and kids’ festive collections in person or connect with our styling specialists.
                    </p>

                    <div className="space-y-5 mb-8">
                      <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-lg bg-[#B32632] text-[#FFF4DF] flex items-center justify-center shrink-0 shadow-xs">
                            <Mail className="w-5 h-5" />
                          </div>
                          <div>
                              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#B32632]">
                                Business Email
                              </h4>
                                <p className="text-sm font-medium text-[#292522] mt-0.5">
                                  namaste@bharatvastra.in
                                </p>
                                  <p className="text-xs text-[#5C534C]">
                                    care@bharatvastra.in
                                  </p>
                                </div>
                              </div>

                              <div className="flex items-start gap-4">
                                  <div className="w-10 h-10 rounded-lg bg-[#E68A23] text-white flex items-center justify-center shrink-0 shadow-xs">
                                    <Phone className="w-5 h-5" />
                                  </div>
                                  <div>
                                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[#E68A23]">
                                        Contact Number
                                      </h4>
                                        <p className="text-sm font-medium text-[#292522] mt-0.5">
                                          +91 98290 45108
                                        </p>
                                          <p className="text-xs text-[#5C534C]">
                                            Toll-Free: 1800-120-8844
                                          </p>
                                        </div>
                                      </div>

                                      <div className="flex items-start gap-4">
                                          <div className="w-10 h-10 rounded-lg bg-[#57345C] text-[#FFF4DF] flex items-center justify-center shrink-0 shadow-xs">
                                            <MapPin className="w-5 h-5" />
                                          </div>
                                          <div>
                                              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#57345C]">
                                                Business Address
                                              </h4>
                                                <p className="text-sm text-[#292522] mt-0.5 leading-relaxed">
                                                  42 Community Hall, BSR Colony, Beerumguda, Hyderabad,Telangana– 533302, India
                                                </p>
                                              </div>
                                          </div>

                                          <div className="flex items-start gap-4">
                                              <div className="w-10 h-10 rounded-lg bg-[#FFF4DF] text-[#C87315] border border-[#E7B83D]/60 flex items-center justify-center shrink-0 shadow-xs">
                                                <Clock className="w-5 h-5" />
                                              </div>
                                              <div>
                                                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#C87315]">
                                                    Boutique Timings
                                                  </h4>
                                                    <p className="text-sm text-[#292522] mt-0.5">
                                                      Monday – Sunday: 10:00 AM – 9:00 PM IST
                                                    </p>
                                                  </div>
                                              </div>
                                            </div>

                                            {/* Social Media Links */}
                                                <div className="pt-6 border-t border-[#292522]/10">
                                                  <span className="text-xs font-semibold uppercase tracking-wider text-[#B32632] block mb-3">
                                                    Follow Bharat Vastra
                                                  </span>
                                                  <div className="flex items-center gap-3">
                                                    {[
                                                      { name: 'Instagram', icon: Instagram, handle: '@bharatvastra.in' },
                                                      { name: 'Facebook', icon: Facebook, handle: '/BharatVastraOfficial' },
                                                      { name: 'Twitter', icon: Twitter, handle: '@BharatVastra' },
                                                      { name: 'YouTube', icon: Youtube, handle: 'Bharat Vastra Lookbook' }
                                                    ].map((soc) => {
                                                      const IconComp = soc.icon;
                                                      return (
                                                        <a
                                                          key={soc.name}
                                                          href={`mailto:namaste@bharatvastra.in?subject=Connecting%20via%20${soc.name}`}
                                                          aria-label={soc.name}
                                                          title={`${soc.name}: ${soc.handle}`}
                                                          className="w-10 h-10 rounded-lg bg-[#FFF4DF] hover:bg-[#B32632] text-[#292522] hover:text-[#FFF4DF] border border-[#292522]/10 flex items-center justify-center transition-colors"
                                                        >
                                                          <IconComp className="w-4 h-4" />
                                                        </a>
                                                      );
                                                    })}
                                                  </div>
                                                </div>
                                            </div>

                                            {/* Right Column: Client-Side Validated Contact Form */}
                                            <div className="lg:col-span-7 bg-[#FFFBF4] rounded-2xl p-6 sm:p-8 border border-[#292522]/15 shadow-xs">
                                              <h3 className="bv-h3 text-[#292522] mb-2">Send Us an Inquiry</h3>
                                              <p className="bv-body-secondary text-[#5C534C] mb-6">
                                                Fill out the form below to test our instant client-side validation and demonstration inquiry preview.
                                              </p>

                                              {submittedData && (
                                                <div
                                                  role="status"
                                                  className="mb-6 p-4 rounded-xl bg-[#FFF4DF] border-2 border-[#E68A23] text-[#292522]"
                                                >
                                                  <div className="flex items-start gap-3">
                                                    <CheckCircle2 className="w-5 h-5 text-[#B32632] shrink-0 mt-0.5" />
                                                    <div className="flex-1">
                                                      <h4 className="text-sm font-bold text-[#B32632]">
                                                        Inquiry Validated &amp; Recorded (Frontend Demonstration)
                                                      </h4>
                                                      <p className="text-xs text-[#5C534C] mt-1">
                                                        Thank you, <strong>{submittedData.fullName}</strong>! Your inquiry regarding{' '}
                                                        <strong>&ldquo;{submittedData.subject}&rdquo;</strong> has been validated on the frontend. Since this is a static demonstration website, no message was transmitted to a remote server. You can also reach us directly at{' '}
                                                        <a
                                                          href={`mailto:namaste@bharatvastra.in?subject=${encodeURIComponent(
                                                            submittedData.subject
                                                          )}`}
                                                          className="text-[#B32632] font-semibold underline"
                                                        >
                                                          namaste@bharatvastra.in
                                                        </a>
                                                        .
                                                      </p>
                                                    </div>
                                                  </div>
                                                </div>
                                              )}

                                              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                  {/* Full Name */}
                                                  <div>
                                                    <label htmlFor="contact-fullName" className="bv-label block mb-1.5 text-[#292522]">
                                                      Full Name <span className="text-[#B32632]">*</span>
                                                    </label>
                                                    <input
                                                      id="contact-fullName"
                                                      name="fullName"
                                                      type="text"
                                                      value={formData.fullName}
                                                      onChange={handleChange}
                                                      placeholder="e.g., Aarav Sharma"
                                                      className={`bv-form-control ${errors.fullName ? 'border-[#B32632] bg-[#FDF0F1]/40' : ''
                                                        }`}
                                                    />
                                                    {errors.fullName && (
                                                      <p className="mt-1 text-xs text-[#B32632] flex items-center gap-1">
                                                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                                        <span>{errors.fullName}</span>
                                                      </p>
                                                    )}
                                                  </div>

                                                  {/* Email Address */}
                                                  <div>
                                                    <label htmlFor="contact-email" className="bv-label block mb-1.5 text-[#292522]">
                                                      Email Address <span className="text-[#B32632]">*</span>
                                                    </label>
                                                    <input
                                                      id="contact-email"
                                                      name="email"
                                                      type="email"
                                                      value={formData.email}
                                                      onChange={handleChange}
                                                      placeholder="e.g., aarav@example.com"
                                                      className={`bv-form-control ${errors.email ? 'border-[#B32632] bg-[#FDF0F1]/40' : ''
                                                        }`}
                                                    />
                                                    {errors.email && (
                                                      <p className="mt-1 text-xs text-[#B32632] flex items-center gap-1">
                                                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                                        <span>{errors.email}</span>
                                                      </p>
                                                    )}
                                                  </div>
                                                </div>

                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                  {/* Phone Number */}
                                                  <div>
                                                    <label htmlFor="contact-phone" className="bv-label block mb-1.5 text-[#292522]">
                                                      Phone Number <span className="text-[#B32632]">*</span>
                                                    </label>
                                                    <input
                                                      id="contact-phone"
                                                      name="phone"
                                                      type="tel"
                                                      value={formData.phone}
                                                      onChange={handleChange}
                                                      placeholder="e.g., 9829045108"
                                                      className={`bv-form-control ${errors.phone ? 'border-[#B32632] bg-[#FDF0F1]/40' : ''
                                                        }`}
                                                    />
                                                    {errors.phone && (
                                                      <p className="mt-1 text-xs text-[#B32632] flex items-center gap-1">
                                                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                                        <span>{errors.phone}</span>
                                                      </p>
                                                    )}
                                                  </div>

                                                  {/* Subject */}
                                                  <div>
                                                    <label htmlFor="contact-subject" className="bv-label block mb-1.5 text-[#292522]">
                                                      Subject <span className="text-[#B32632]">*</span>
                                                    </label>
                                                    <input
                                                      id="contact-subject"
                                                      name="subject"
                                                      type="text"
                                                      value={formData.subject}
                                                      onChange={handleChange}
                                                      placeholder="e.g., Bridal Saree Customization"
                                                      className={`bv-form-control ${errors.subject ? 'border-[#B32632] bg-[#FDF0F1]/40' : ''
                                                        }`}
                                                    />
                                                    {errors.subject && (
                                                      <p className="mt-1 text-xs text-[#B32632] flex items-center gap-1">
                                                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                                        <span>{errors.subject}</span>
                                                      </p>
                                                    )}
                                                  </div>
                                                </div>

                                                {/* Message */}
                                                <div>
                                                  <label htmlFor="contact-message" className="bv-label block mb-1.5 text-[#292522]">
                                                    Message <span className="text-[#B32632]">*</span>
                                                  </label>
                                                  <textarea
                                                    id="contact-message"
                                                    name="message"
                                                    rows={4}
                                                    value={formData.message}
                                                    onChange={handleChange}
                                                    placeholder="Tell us about your occasion, preferred fabrics, or sizing questions..."
                                                    className={`bv-form-control resize-y ${errors.message ? 'border-[#B32632] bg-[#FDF0F1]/40' : ''
                                                      }`}
                                                  />
                                                  {errors.message && (
                                                    <p className="mt-1 text-xs text-[#B32632] flex items-center gap-1">
                                                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                                      <span>{errors.message}</span>
                                                    </p>
                                                  )}
                                                </div>

                                                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                                  <span className="text-xs text-[#5C534C]">
                                                    * All fields are required. Validated directly in your browser.
                                                  </span>
                                                  <button type="submit" className="bv-btn-primary px-7 py-3">
                                                    <Send className="w-4 h-4" />
                                                    <span>Submit Inquiry</span>
                                                  </button>
                                                </div>
                                              </form>
                                            </div>
                                          </div>
                                        </div>
                                      </section >
                                      );
}
