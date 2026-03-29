import { motion } from "motion/react";
import { Check } from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function Services() {
  const services = [
    {
      title: "General Checkup & Consultation",
      description: "Comprehensive health examinations for your pets to ensure they stay in optimal health.",
      features: [
        "Physical examination",
        "Weight and vital signs monitoring",
        "Nutritional counseling",
        "Behavioral advice",
        "Preventive care planning"
      ],
      price: "₹500 - ₹1,000",
      image: "https://images.unsplash.com/photo-1719464454959-9cf304ef4774?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZXRlcmluYXJpYW4lMjBleGFtaW5pbmclMjBjdXRlJTIwZG9nfGVufDF8fHx8MTc3NDczNzA3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Vaccinations & Immunizations",
      description: "Protect your pets from dangerous diseases with our comprehensive vaccination programs.",
      features: [
        "Puppy & kitten vaccination series",
        "Annual booster shots",
        "Rabies vaccination",
        "Bordetella (kennel cough)",
        "Vaccination records & reminders"
      ],
      price: "₹300 - ₹1,500",
      image: "https://images.unsplash.com/photo-1770836037793-95bdbf190f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZXRlcmluYXJ5JTIwZG9jdG9yJTIwcGV0c3xlbnwxfHx8fDE3NzQ3MzcwNzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Surgical Services",
      description: "State-of-the-art surgical facilities with experienced surgeons for routine and complex procedures.",
      features: [
        "Spay/neuter surgery",
        "Soft tissue surgery",
        "Orthopedic surgery",
        "Tumor removal",
        "Post-operative care"
      ],
      price: "₹5,000 - ₹50,000",
      image: "https://images.unsplash.com/photo-1682663947127-ac9d59d7f312?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXQlMjBzdXJnZXJ5JTIwZXF1aXBtZW50fGVufDF8fHx8MTc3NDczNzA3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Dental Care",
      description: "Professional dental services to maintain your pet's oral health and prevent diseases.",
      features: [
        "Dental cleaning & polishing",
        "Tooth extractions",
        "Oral health examinations",
        "Periodontal disease treatment",
        "Home dental care guidance"
      ],
      price: "₹2,000 - ₹8,000",
      image: "https://images.unsplash.com/photo-1774279922369-755504a8b495?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGNhdCUyMGFuaW1hbCUyMGNsaW5pY3xlbnwxfHx8fDE3NzQ3MzcwNzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Grooming Services",
      description: "Professional grooming to keep your pet clean, comfortable, and looking their best.",
      features: [
        "Bath & blow dry",
        "Haircut & styling",
        "Nail trimming & filing",
        "Ear cleaning",
        "Breed-specific grooming"
      ],
      price: "₹800 - ₹3,000",
      image: "https://images.unsplash.com/photo-1625321171045-1fea4ac688e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXRzJTIwZ3Jvb21pbmclMjBjYXJlfGVufDF8fHx8MTc3NDczNzA3M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Emergency Care (24/7)",
      description: "Round-the-clock emergency veterinary services for urgent medical situations.",
      features: [
        "24/7 emergency hotline",
        "Critical care & stabilization",
        "Emergency surgery",
        "Poison control",
        "Trauma care"
      ],
      price: "₹2,000 - ₹20,000+",
      image: "https://images.unsplash.com/photo-1762625570087-6d98fca29531?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjbGluaWMlMjB3YWl0aW5nJTIwcm9vbXxlbnwxfHx8fDE3NzQ3MzcwNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Diagnostic Services",
      description: "Advanced diagnostic testing to accurately diagnose and treat your pet's conditions.",
      features: [
        "Blood tests & lab work",
        "X-rays & ultrasound",
        "ECG & heart monitoring",
        "Urinalysis",
        "Fecal examinations"
      ],
      price: "₹1,000 - ₹5,000",
      image: "https://images.unsplash.com/photo-1682663947127-ac9d59d7f312?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXQlMjBzdXJnZXJ5JTIwZXF1aXBtZW50fGVufDF8fHx8MTc3NDczNzA3Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Pet Boarding & Daycare",
      description: "Safe and comfortable accommodation for your pets when you're away.",
      features: [
        "Climate-controlled rooms",
        "Regular exercise & playtime",
        "Medication administration",
        "Daily health monitoring",
        "Photo updates for owners"
      ],
      price: "₹600 - ₹1,500/day",
      image: "https://images.unsplash.com/photo-1661762997507-728e42d35f09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXRlJTIwcHVwcHklMjBnb2xkZW4lMjByZXRyaWV2ZXJ8ZW58MXx8fHwxNzc0NzM3MDczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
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
            <h1 className="text-5xl mb-6">Our Services</h1>
            <p className="text-xl">
              Comprehensive veterinary care services designed to keep your pets healthy, happy, and thriving
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="rounded-xl overflow-hidden shadow-xl">
                    <ImageWithFallback
                      src={service.image}
                      alt={service.title}
                      className="w-full h-96 object-cover"
                    />
                  </div>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="bg-white p-8 rounded-xl shadow-lg">
                    <h2 className="text-3xl mb-4">{service.title}</h2>
                    <p className="text-gray-600 mb-6">{service.description}</p>
                    
                    <div className="mb-6">
                      <h3 className="text-lg mb-3 text-gray-700">What's Included:</h3>
                      <ul className="space-y-2">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2">
                            <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-700">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between pt-6 border-t">
                      <div>
                        <p className="text-sm text-gray-500">Starting from</p>
                        <p className="text-2xl text-blue-600">{service.price}</p>
                      </div>
                      <Link
                        to="/appointment"
                        className="bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition-colors"
                      >
                        Book Now
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl mb-4">Not Sure Which Service You Need?</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Contact us for a consultation and we'll help you determine the best care plan for your pet
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-blue-600 text-white px-8 py-4 rounded-full hover:bg-blue-700 transition-colors"
              >
                Contact Us
              </Link>
              <a
                href="tel:+913312345678"
                className="bg-white text-blue-600 px-8 py-4 rounded-full hover:bg-gray-100 transition-colors border-2 border-blue-600"
              >
                Call: +91 33 1234 5678
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
