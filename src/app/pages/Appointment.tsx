import { motion } from "motion/react";
import { Calendar, Clock, User, Phone, Mail, PawPrint } from "lucide-react";
import { useState } from "react";

export function Appointment() {
  const [formData, setFormData] = useState({
    petOwnerName: "",
    email: "",
    phone: "",
    petName: "",
    petType: "",
    petAge: "",
    service: "",
    date: "",
    time: "",
    notes: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock form submission
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        petOwnerName: "",
        email: "",
        phone: "",
        petName: "",
        petType: "",
        petAge: "",
        service: "",
        date: "",
        time: "",
        notes: ""
      });
    }, 4000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const timeSlots = [
    "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "12:00 PM", "12:30 PM", "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM",
    "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-green-600 text-white py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl mb-6">Book an Appointment</h1>
            <p className="text-xl">
              Schedule a visit for your pet and let our expert veterinarians provide the best care
            </p>
          </motion.div>
        </div>
      </section>

      {/* Appointment Form */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white p-12 rounded-xl shadow-2xl text-center"
              >
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-3xl text-green-600 mb-4">Appointment Confirmed!</h2>
                <p className="text-xl text-gray-600 mb-6">
                  Thank you for booking with PawCare Clinic. We've sent a confirmation email with all the details.
                </p>
                <div className="bg-blue-50 p-6 rounded-lg mb-6">
                  <p className="text-gray-700 mb-2">
                    <strong>Date:</strong> {formData.date}
                  </p>
                  <p className="text-gray-700 mb-2">
                    <strong>Time:</strong> {formData.time}
                  </p>
                  <p className="text-gray-700">
                    <strong>Service:</strong> {formData.service}
                  </p>
                </div>
                <p className="text-gray-600">
                  Please arrive 10 minutes early. If you need to reschedule, call us at <strong>+91 33 1234 5678</strong>
                </p>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-8 md:p-12 rounded-xl shadow-2xl"
              >
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-blue-600" />
                  </div>
                  <h2 className="text-3xl">Appointment Details</h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Pet Owner Information */}
                  <div className="space-y-6">
                    <h3 className="text-xl flex items-center gap-2 text-gray-700">
                      <User className="w-5 h-5" />
                      Your Information
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="petOwnerName" className="block text-sm mb-2 text-gray-700">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="petOwnerName"
                          name="petOwnerName"
                          value={formData.petOwnerName}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                          placeholder="Your name"
                        />
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-sm mb-2 text-gray-700">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm mb-2 text-gray-700">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  <div className="border-t pt-6 space-y-6">
                    <h3 className="text-xl flex items-center gap-2 text-gray-700">
                      <PawPrint className="w-5 h-5" />
                      Pet Information
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div>
                        <label htmlFor="petName" className="block text-sm mb-2 text-gray-700">
                          Pet Name *
                        </label>
                        <input
                          type="text"
                          id="petName"
                          name="petName"
                          value={formData.petName}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                          placeholder="Pet's name"
                        />
                      </div>

                      <div>
                        <label htmlFor="petType" className="block text-sm mb-2 text-gray-700">
                          Pet Type *
                        </label>
                        <select
                          id="petType"
                          name="petType"
                          value={formData.petType}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                        >
                          <option value="">Select type</option>
                          <option value="dog">Dog</option>
                          <option value="cat">Cat</option>
                          <option value="bird">Bird</option>
                          <option value="rabbit">Rabbit</option>
                          <option value="hamster">Hamster</option>
                          <option value="other">Other</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="petAge" className="block text-sm mb-2 text-gray-700">
                          Pet Age *
                        </label>
                        <input
                          type="text"
                          id="petAge"
                          name="petAge"
                          value={formData.petAge}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                          placeholder="e.g., 2 years"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="border-t pt-6 space-y-6">
                    <h3 className="text-xl flex items-center gap-2 text-gray-700">
                      <Calendar className="w-5 h-5" />
                      Appointment Details
                    </h3>

                    <div>
                      <label htmlFor="service" className="block text-sm mb-2 text-gray-700">
                        Service Required *
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                      >
                        <option value="">Select service</option>
                        <option value="General Checkup">General Checkup</option>
                        <option value="Vaccination">Vaccination</option>
                        <option value="Surgery Consultation">Surgery Consultation</option>
                        <option value="Dental Care">Dental Care</option>
                        <option value="Grooming">Grooming</option>
                        <option value="Emergency">Emergency</option>
                        <option value="Diagnostic Testing">Diagnostic Testing</option>
                        <option value="Follow-up Visit">Follow-up Visit</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="date" className="block text-sm mb-2 text-gray-700">
                          Preferred Date *
                        </label>
                        <input
                          type="date"
                          id="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          required
                          min={new Date().toISOString().split('T')[0]}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                        />
                      </div>

                      <div>
                        <label htmlFor="time" className="block text-sm mb-2 text-gray-700">
                          Preferred Time *
                        </label>
                        <select
                          id="time"
                          name="time"
                          value={formData.time}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                        >
                          <option value="">Select time</option>
                          {timeSlots.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="notes" className="block text-sm mb-2 text-gray-700">
                        Additional Notes (Optional)
                      </label>
                      <textarea
                        id="notes"
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                        placeholder="Any specific concerns or symptoms?"
                      />
                    </div>
                  </div>

                  <div className="bg-blue-50 p-6 rounded-lg">
                    <h4 className="font-bold text-gray-800 mb-2">Important Information:</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Please arrive 10 minutes before your scheduled appointment</li>
                      <li>• Bring any previous medical records or test results</li>
                      <li>• For emergency cases, call us immediately at +91 33 1234 5678</li>
                      <li>• Cancellations must be made at least 24 hours in advance</li>
                    </ul>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 text-lg"
                  >
                    <Calendar className="w-5 h-5" />
                    Book Appointment
                  </button>
                </form>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Quick Contact */}
      {!submitted && (
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <h2 className="text-3xl mb-4">Need Immediate Assistance?</h2>
                <p className="text-xl text-gray-600 mb-8">
                  For urgent matters or if you prefer to book over the phone
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <a
                    href="tel:+913312345678"
                    className="bg-blue-600 text-white px-8 py-4 rounded-full hover:bg-blue-700 transition-colors flex items-center gap-2"
                  >
                    <Phone className="w-5 h-5" />
                    Call: +91 33 1234 5678
                  </a>
                  <a
                    href="mailto:info@pawcareclinic.com"
                    className="bg-white text-blue-600 px-8 py-4 rounded-full hover:bg-gray-100 transition-colors border-2 border-blue-600 flex items-center gap-2"
                  >
                    <Mail className="w-5 h-5" />
                    Email Us
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
