import React, { useState } from 'react';
import { Sparkles, Calendar, Clock, User, Phone, MapPin, CheckCircle } from 'lucide-react';

export default function BookingForm() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState('');
  const [serviceType, setServiceType] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [requirements, setRequirements] = useState('');
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Show booking success modal
    setShowModal(true);

    // Format date nicely (DD/MM/YYYY)
    const formattedDate = date ? date.split('-').reverse().join('/') : '';

    // Prefill customized WhatsApp Message routing text
    const waText = `Hello Nikita! I want to secure a Makeup slot:\n\n` +
                   `• *Name*: ${fullName}\n` +
                   `• *Contact*: ${phone}\n` +
                   `• *Event*: ${eventType}\n` +
                   `• *Service Required*: ${serviceType}\n` +
                   `• *Location*: ${location}\n` +
                   `• *Event Date*: ${formattedDate}\n` +
                   `• *Event Time*: ${time}\n` +
                   `• *Extra Details*: ${requirements || 'None'}`;
    
    const prefilledUrl = `https://wa.me/919699459863?text=${encodeURIComponent(waText)}`;

    // Automatically trigger redirection to WhatsApp after a brief timeout
    setTimeout(() => {
      window.open(prefilledUrl, '_blank', 'noopener,noreferrer');
    }, 2000);
  };

  const closeSuccessModal = () => {
    setShowModal(false);
    // Reset form
    setFullName('');
    setPhone('');
    setEventType('');
    setServiceType('');
    setLocation('');
    setDate('');
    setTime('');
    setRequirements('');
  };

  return (
    <section id="booking" className="py-20 sm:py-28 bg-nude-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl border border-nude-200 relative overflow-hidden">
          
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-goldAccent to-nude-950"></div>

          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs uppercase tracking-widest text-goldAccent font-semibold inline-flex items-center gap-1.5 bg-nude-50 px-3.5 py-1.5 rounded-full border border-nude-100">
              <Sparkles className="w-3.5 h-3.5 text-goldAccent animate-pulse" />
              Online Scheduling
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-nude-950 mt-3 font-medium">
              Book Your Special Day
            </h2>
            <p className="text-[10px] text-nude-400 tracking-widest uppercase mt-2 font-medium">
              Timezone standards strictly in local Indian Standard Time (IST)
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase tracking-widest text-nude-400 font-bold flex items-center gap-1" htmlFor="full-name">
                  <User className="w-3.5 h-3.5 text-nude-300" />
                  Full Name *
                </label>
                <input 
                  className="w-full bg-nude-50 border border-nude-200/80 rounded-xl px-4 py-3.5 text-sm text-nude-950 focus:outline-none focus:border-goldAccent focus:ring-1 focus:ring-goldAccent transition-all font-light" 
                  type="text" 
                  id="full-name" 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required 
                  placeholder="Ex. Aarti Shinde"
                />
              </div>
              
              {/* Mobile Number */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase tracking-widest text-nude-400 font-bold flex items-center gap-1" htmlFor="phone">
                  <Phone className="w-3.5 h-3.5 text-nude-300" />
                  Mobile Number *
                </label>
                <input 
                  className="w-full bg-nude-50 border border-nude-200/80 rounded-xl px-4 py-3.5 text-sm text-nude-950 focus:outline-none focus:border-goldAccent focus:ring-1 focus:ring-goldAccent transition-all font-light" 
                  type="tel" 
                  id="phone" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required 
                  placeholder="Ex. +91 96994 59863"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Event Type */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase tracking-widest text-nude-400 font-bold flex items-center gap-1" htmlFor="event-type">
                  <Sparkles className="w-3.5 h-3.5 text-nude-300" />
                  Event Type *
                </label>
                <select 
                  className="w-full bg-nude-50 border border-nude-200/80 rounded-xl px-4 py-3.5 text-sm text-nude-950 focus:outline-none focus:border-goldAccent focus:ring-1 focus:ring-goldAccent transition-all font-light" 
                  id="event-type" 
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  required
                >
                  <option value="">Select Event Type</option>
                  <option value="Wedding">Wedding</option>
                  <option value="Engagement">Engagement</option>
                  <option value="Reception">Reception</option>
                  <option value="Party">Party Look</option>
                  <option value="Photoshoot">Photoshoot</option>
                  <option value="Other">Other Event</option>
                </select>
              </div>

              {/* Select Service package */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase tracking-widest text-nude-400 font-bold flex items-center gap-1" htmlFor="service-type">
                  <Sparkles className="w-3.5 h-3.5 text-nude-300" />
                  Select Service Package *
                </label>
                <select 
                  className="w-full bg-nude-50 border border-nude-200/80 rounded-xl px-4 py-3.5 text-sm text-nude-950 focus:outline-none focus:border-goldAccent focus:ring-1 focus:ring-goldAccent transition-all font-light" 
                  id="service-type" 
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  required
                >
                  <option value="">Select Makeup Package</option>
                  <option value="Bridal Makeup Package">Bridal Makeup (Starting ₹8,999)</option>
                  <option value="HD Bridal Makeup Package">HD Bridal Makeup (Starting ₹12,999)</option>
                  <option value="Engagement Makeup">Engagement Makeup (Starting ₹5,999)</option>
                  <option value="Party Makeup">Party Makeup (Starting ₹2,499)</option>
                  <option value="Reception Makeup">Reception Makeup (Starting ₹4,999)</option>
                  <option value="Photoshoot Makeup">Photoshoot Makeup (Starting ₹3,999)</option>
                  <option value="Simple Look Makeup">Simple Look Makeup (Starting ₹1,499)</option>
                  <option value="Custom Home Package">Custom Home Package (On Discussion)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {/* Location/City */}
              <div className="flex flex-col gap-1.5 sm:col-span-1">
                <label className="text-[10px] uppercase tracking-widest text-nude-400 font-bold flex items-center gap-1" htmlFor="location">
                  <MapPin className="w-3.5 h-3.5 text-nude-300" />
                  Location / City *
                </label>
                <input 
                  className="w-full bg-nude-50 border border-nude-200/80 rounded-xl px-4 py-3.5 text-sm text-nude-950 focus:outline-none focus:border-goldAccent focus:ring-1 focus:ring-goldAccent transition-all font-light" 
                  type="text" 
                  id="location" 
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  required 
                  placeholder="Ex. Karad, Satara, Pune"
                />
              </div>

              {/* Event Date */}
              <div className="flex flex-col gap-1.5 sm:col-span-1">
                <label className="text-[10px] uppercase tracking-widest text-nude-400 font-bold flex items-center gap-1" htmlFor="date">
                  <Calendar className="w-3.5 h-3.5 text-nude-300" />
                  Event Date *
                </label>
                <input 
                  className="w-full bg-nude-50 border border-nude-200/80 rounded-xl px-4 py-3.5 text-sm text-nude-950 focus:outline-none focus:border-goldAccent focus:ring-1 focus:ring-goldAccent transition-all font-light" 
                  type="date" 
                  id="date" 
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>

              {/* Preferred Time */}
              <div className="flex flex-col gap-1.5 sm:col-span-1">
                <label className="text-[10px] uppercase tracking-widest text-nude-400 font-bold flex items-center gap-1" htmlFor="time">
                  <Clock className="w-3.5 h-3.5 text-nude-300" />
                  Preferred Time *
                </label>
                <input 
                  className="w-full bg-nude-50 border border-nude-200/80 rounded-xl px-4 py-3.5 text-sm text-nude-950 focus:outline-none focus:border-goldAccent focus:ring-1 focus:ring-goldAccent transition-all font-light" 
                  type="time" 
                  id="time" 
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Additional Requirements */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase tracking-widest text-nude-400 font-bold" htmlFor="requirements">
                Additional Requirements / Dress Details
              </label>
              <textarea 
                className="w-full bg-nude-50 border border-nude-200/80 rounded-xl px-4 py-3.5 text-sm text-nude-950 focus:outline-none focus:border-goldAccent focus:ring-1 focus:ring-goldAccent transition-all h-28 resize-none font-light leading-relaxed" 
                id="requirements" 
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                placeholder="Tell us if you need extra styling for bridesmaids or family, details about your outfit colors, heavy jewelry settings, or specialized theme profiles..."
              ></textarea>
            </div>

            {/* Submit Action */}
            <div className="text-center pt-4">
              <button 
                type="submit" 
                className="w-full sm:w-auto bg-nude-950 text-white text-xs font-semibold tracking-widest uppercase py-4 px-12 rounded-full hover:bg-goldAccent hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 shadow-md flex items-center justify-center gap-2 mx-auto"
              >
                <Sparkles className="w-4 h-4 text-goldBright animate-spin" />
                Check Availability & Secure Date
              </button>
            </div>
          </form>

          {/* Clean modal success confirmation */}
          {showModal && (
            <div className="fixed inset-0 z-[110] bg-nude-950/80 flex items-center justify-center p-4 animate-fadeIn">
              <div 
                className="bg-white rounded-3xl p-8 max-w-md w-full text-center border border-nude-100 shadow-2xl relative"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-100">
                  <CheckCircle className="w-8 h-8 animate-pulse" />
                </div>
                <h3 className="font-serif text-2xl text-nude-950 mb-2 font-medium">
                  Request Processed!
                </h3>
                <p className="text-xs text-nude-400 font-light leading-relaxed mb-6">
                  Your reservation slot has been formatted! You will now be redirected automatically to WhatsApp to finalise coordinates with Nikita.
                </p>
                <div className="flex flex-col gap-2">
                  <button 
                    onClick={() => {
                      const formattedDate = date ? date.split('-').reverse().join('/') : '';
                      const waText = `Hello Nikita! I want to secure a Makeup slot:\n\n` +
                                     `• *Name*: ${fullName}\n` +
                                     `• *Contact*: ${phone}\n` +
                                     `• *Event*: ${eventType}\n` +
                                     `• *Service Required*: ${serviceType}\n` +
                                     `• *Location*: ${location}\n` +
                                     `• *Event Date*: ${formattedDate}\n` +
                                     `• *Event Time*: ${time}\n` +
                                     `• *Extra Details*: ${requirements || 'None'}`;
                      window.open(`https://wa.me/919699459863?text=${encodeURIComponent(waText)}`, '_blank');
                    }}
                    className="w-full bg-nude-950 text-white text-xs font-semibold tracking-widest uppercase py-3.5 rounded-full hover:bg-goldAccent transition-all"
                  >
                    Continue to WhatsApp
                  </button>
                  <button 
                    onClick={closeSuccessModal}
                    className="w-full bg-transparent text-nude-400 text-xs tracking-widest uppercase py-3 hover:text-nude-950 transition-all font-medium"
                  >
                    Go Back / Close
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
