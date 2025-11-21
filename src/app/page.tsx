"use client";

import Image from 'next/image';
import { ArrowRightIcon, CalendarIcon, MapPinIcon, UsersIcon, SparklesIcon } from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <>
      
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-black via-slate-900 to-black overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        
        <div className="relative z-10 text-center px-6 max-w-7xl mx-auto">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-10"
          >
            <div className="flex justify-center mb-8">
              <Image
                src="/cx-logo.png" 
                alt="CX & Loyalty Summit Logo"
                width={400}
                height={200}
                className="drop-shadow-2xl"
              />
            </div>

            <h1 className="text-5xl md:text-7xl font-bold gradient-text leading-tight">
              2<sup className="text-3xl md:text-5xl">nd</sup> Annual<br />
              CX & LOYALTY<br />
              SUMMIT MENA 2023
            </h1>

            <div className="mt-8 flex flex-col md:flex-row items-center justify-center gap-6 text-xl md:text-2xl text-blue-300">
              <div className="flex items-center gap-3">
                <CalendarIcon className="w-8 h-8" />
                <span>1-2 November 2023</span>
              </div>
              <div className="hidden md:block w-1 h-12 bg-blue-500"></div>
              <div className="flex items-center gap-3">
                <MapPinIcon className="w-8 h-8" />
                <span>Dubai, UAE</span>
              </div>
            </div>

            <p className="mt-10 text-lg md:text-xl text-gray-300 max-w-4xl mx-auto">
              Driving revenue building relations through CX transformation & increased brand Loyalty
            </p>

            <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center">
              <a
                href="#register"
                className="px-10 py-5 bg-gradient-to-r from-red-600 to-pink-600 text-white font-bold text-lg rounded-full hover:scale-105 transition-transform inline-flex items-center gap-3"
              >
                Register Now <ArrowRightIcon className="w-6 h-6" />
              </a>
              <a
                href="#sponsor"
                className="px-10 py-5 border-2 border-blue-500 text-blue-400 font-bold text-lg rounded-full hover:bg-blue-500 hover:text-white transition-all"
              >
                Become a Sponsor
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      
      <section className="py-20 bg-slate-900">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          {[
            { icon: UsersIcon, stat: "300+", label: "Senior CX Leaders" },
            { icon: SparklesIcon, stat: "40+", label: "World-Class Speakers" },
            { icon: CalendarIcon, stat: "2 Days", label: "Of Insights & Networking" },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="bg-black/50 backdrop-blur border border-blue-800/30 rounded-2xl p-10"
            >
              <item.icon className="w-16 h-16 mx-auto mb-4 text-blue-400" />
              <h3 className="text-5xl font-bold text-blue-400">{item.stat}</h3>
              <p className="text-gray-400 mt-3">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

     
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-bold text-center gradient-text mb-16">
            Topic Highlights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              "Hyper-Personalization & CX Transformation",
              "Brand Communities → Advocacy",
              "Gamification for Loyalty & Revenue",
              "Voice of Employee + Voice of Customer",
              "Multichannel Consistency",
              "Data, CRM & Marketing Automation",
              "Complaint Handling → Retention",
              "Social Media Shaping CX",
              "Customer Analytics & Segmentation",
            ].map((topic, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 border border-blue-700/30 rounded-xl p-6 backdrop-blur hover:border-blue-500 transition-all"
              >
                <h3 className="text-xl font-semibold text-blue-300">{topic}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-bold gradient-text mb-16">
            Who Will You Meet?
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-left">
            {[
              "CXOs & VPs",
              "Chief Marketing Officers",
              "Heads of Customer Experience",
              "Heads of Digital Transformation",
              "Heads of Loyalty Programs",
              "Heads of Customer Insights",
              "Heads of Rewards",
              "Customer Value Leaders",
            ].map((role, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-black/60 border border-blue-800/40 rounded-lg p-6 hover:border-blue-400 transition-all"
              >
                <p className="text-blue-300 font-medium">{role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-bold gradient-text mb-16">
            Target Industries
          </h2>
          <div className="flex flex-wrap justify-center gap-6 text-2xl">
            {["BFSI", "Retail & E-Commerce", "Telecommunication", "Hospitality", "Travel & Tourism", "Aviation", "FMCG & CPG"].map((ind) => (
              <span key={ind} className="px-8 py-4 bg-gradient-to-r from-blue-900 to-purple-900 rounded-full border border-blue-600">
                {ind}
              </span>
            ))}
          </div>
        </div>
      </section>

      
      <section id="register" className="py-32 bg-gradient-to-t from-blue-950 to-black text-center">
        <h2 className="text-5xl md:text-7xl font-bold gradient-text mb-10">
          Ready to Transform CX & Loyalty?
        </h2>
        <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
          Join 300+ senior leaders in Dubai this November.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <a
            href="https://www.cxloyaltymena.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-12 py-6 bg-gradient-to-r from-red-600 to-pink-600 text-white font-bold text-xl rounded-full hover:scale-110 transition-transform inline-flex items-center gap-4"
          >
            Register Now <ArrowRightIcon className="w-8 h-8" />
          </a>
          <a
            href="mailto:info@verve-management.com"
            className="px-12 py-6 border-2 border-blue-500 text-blue-400 font-bold text-xl rounded-full hover:bg-blue-500 hover:text-white transition-all"
          >
            Sponsorship Enquiry
          </a>
        </div>
        <p className="mt-12 text-gray-400">
          Contact: +971 4 243 4677 | info@verve-management.com
        </p>
      </section>
    </>
  );
}