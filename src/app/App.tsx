import { useState, useEffect } from "react";
import { PresentationSlide } from "./components/PresentationSlide";
import { FeatureCard } from "./components/FeatureCard";
import {
  ChevronLeft,
  ChevronRight,
  Bed,
  Wifi,
  Lock,
  Zap,
  Battery,
  Sun,
  Boxes,
  Clock,
  Waves,
  Heart,
  Wind,
  Users,
  Plane,
  Briefcase,
  Globe,
  TrendingUp,
  Shield,
  Award,
  CheckCircle2,
} from "lucide-react";

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    // Slide 1: Title
    <PresentationSlide
      key="title"
      background="https://images.unsplash.com/photo-1627750673161-02af15c7c722?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXJwb3J0JTIwbG91bmdlJTIwbHV4dXJ5fGVufDF8fHx8MTc3ODIyNTk0MHww&ixlib=rb-4.1.0&q=80&w=1080"
      className="relative"
    >
      {/* Dark overlay for better text visibility */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] pointer-events-none" />

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-8 text-center">
        {/* Logo - Positioned Higher */}
        <div className="mb-8 -mt-20">
          <div className="bg-white/90 backdrop-blur-md rounded-2xl p-6 inline-block shadow-2xl border border-white/20">
            <img
              src="/logo.png"
              alt="V Elements Group Logo"
              className="h-32 w-auto object-contain"
            />
          </div>
        </div>

        {/* Business Proposal Badge */}
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-full mb-8 inline-block shadow-lg backdrop-blur-sm">
          <span className="text-sm tracking-widest font-semibold uppercase">
            Business Proposal
          </span>
        </div>

        {/* Main Title with better visibility */}
        <h1 className="text-7xl font-bold text-white mb-6 tracking-tight drop-shadow-2xl">
          Airport Lifestyle Oasis
        </h1>

        {/* Subtitle */}
        <p className="text-3xl text-white font-light mb-4 drop-shadow-lg">
          Premium Spa & Sleeping Capsules
        </p>

        {/* Description with background for readability */}
        <div className="  rounded-xl px-8 py-4 mb-12 max-w-3xl">
          <p className="text-xl text-white/95 leading-relaxed">
            Redefining comfort and wellness for the modern traveler at Abu Dhabi Airport
          </p>
        </div>

        {/* Footer */}
        <div className="flex items-center gap-3 text-white bg-white/10 backdrop-blur-md px-8 py-4 rounded-full border border-white/20 shadow-lg">
          <span className="text-lg font-medium">
            Presented by V Elements Group of Management
          </span>
        </div>
      </div>
    </PresentationSlide>,

    // Slide 2: About V Elements
    <PresentationSlide
      key="about"
      background="/abou.jpeg"
      className="bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900"
    >
      <div className="flex-1 flex items-center justify-center px-16 py-16">
        <div className="max-w-7xl w-full">
          <div className="text-center mb-16">
            <h1 className="text-6xl font-bold text-white mb-4">
              About V Elements Group
            </h1>
            <div className="w-32 h-1 bg-gradient-to-r from-purple-400 to-blue-400 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-10">
              <h2 className="text-3xl text-white mb-6">
                Our Legacy
              </h2>
              <p className="text-white/100 text-xl leading-relaxed mb-8">
                V Elements Group of Management combines horizons
                of professional excellence in hospitality, tours
                and travel, wellness and spa with a unique
                personal style that makes us exceptional.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="bg-purple-500 w-12 h-12 rounded-full flex items-center justify-center">
                    <Award className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">
                      Founded
                    </p>
                    <p className="text-white text-lg font-semibold">
                      2010, Abu Dhabi, UAE
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-blue-500 w-12 h-12 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white/60 text-base">
                      Founder
                    </p>
                    <p className="text-white text-xl font-semibold">
                      Chen Lili
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-indigo-500 w-12 h-12 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">
                      Experience
                    </p>
                    <p className="text-white text-lg font-semibold">
                      12+ Years
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-pink-500 w-12 h-12 rounded-full flex items-center justify-center">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm">
                      Approach
                    </p>
                    <p className="text-white text-lg font-semibold">
                      Community-Rooted Excellence
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-10">
              <h2 className="text-3xl text-white mb-6">
                Our Expertise
              </h2>
              <div className="space-y-6">
                <div className="border-l-4 border-purple-400 pl-6">
                  <h3 className="text-white mb-2">
                    Hospitality Excellence
                  </h3>
                  <p className="text-white text-base">
                    Premium service standards that exceed
                    expectations
                  </p>
                </div>
                <div className="border-l-4 border-blue-400 pl-6">
                  <h3 className="text-white mb-2">
                    Wellness & Spa
                  </h3>
                  <p className="text-white">
                    Holistic rejuvenation experiences
                  </p>
                </div>
                <div className="border-l-4 border-indigo-400 pl-6">
                  <h3 className="text-white mb-2">
                    Tours & Travel
                  </h3>
                  <p className="text-white">
                    Curated journey experiences
                  </p>
                </div>
                <div className="border-l-4 border-pink-400 pl-6">
                  <h3 className="text-white mb-2">
                    Professional Team
                  </h3>
                  <p className="text-white">
                    Proven professionals with rich industry expertise
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PresentationSlide>,

    // Slide 3: Concept Overview
    <PresentationSlide
      key="concept"
      background="/cap.jpeg"
      className="relative"
    >
      {/* Dark overlay for better text visibility */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] pointer-events-none" />

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-12 py-6">
        <div className="max-w-7xl w-full">

          {/* Header - Compact */}
          <div className="text-center mb-6">
            <h1 className="text-5xl font-bold text-white mb-2 drop-shadow-2xl">
              The Concept
            </h1>
            <h2 className="text-2xl font-semibold text-purple-300">
              Premium Airport Lifestyle Experience
            </h2>
          </div>

          {/* Description - Compact */}
          <div className="mb-6">
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl max-w-5xl mx-auto">
              <p className="text-white text-xl leading-relaxed text-center">
                V Elements Group introduces a next-generation airport lifestyle destination combining
                <span className="text-purple-300 font-semibold"> Sleeping Capsules</span>,
                <span className="text-blue-300 font-semibold"> Spa & Wellness</span>, and
                <span className="text-pink-300 font-semibold"> premium hospitality</span> in one luxurious environment.
              </p>
              <p className="text-white/90 text-xl leading-relaxed text-center mt-3">
                Transforming airport waiting time into a <span className="text-green-400 font-semibold">comfortable, rejuvenating experience</span> through smart resting spaces and personalized services.
              </p>
            </div>
          </div>

          {/* Key Benefits - Compact 3x2 Grid */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-5 text-center flex items-center justify-center gap-2">
              <Award className="w-6 h-6 text-yellow-400" />
              Key Benefits
            </h3>

            <div className="grid grid-cols-3 gap-4">
              {/* Benefit 1 */}
              <div className="bg-purple-600/30 backdrop-blur-md border border-purple-400/30 rounded-xl p-4 text-center">
                <div className="bg-purple-500 w-10 h-10 rounded-lg flex items-center justify-center mb-2 mx-auto">
                  <Bed className="w-5 h-5 text-white" />
                </div>
                <p className="text-white text-base font-medium">Private capsules for quality rest</p>
              </div>

              {/* Benefit 2 */}
              <div className="bg-blue-600/30 backdrop-blur-md border border-blue-400/30 rounded-xl p-4 text-center">
                <div className="bg-blue-500 w-10 h-10 rounded-lg flex items-center justify-center mb-2 mx-auto">
                  <Waves className="w-5 h-5 text-white" />
                </div>
                <p className="text-white text-base font-medium">Spa treatments to reduce stress</p>
              </div>

              {/* Benefit 3 */}
              <div className="bg-indigo-600/30 backdrop-blur-md border border-indigo-400/30 rounded-xl p-4 text-center">
                <div className="bg-indigo-500 w-10 h-10 rounded-lg flex items-center justify-center mb-2 mx-auto">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <p className="text-white text-base font-medium">Premium comfort & privacy</p>
              </div>

              {/* Benefit 4 */}
              <div className="bg-pink-600/30 backdrop-blur-md border border-pink-400/30 rounded-xl p-4 text-center">
                <div className="bg-pink-500 w-10 h-10 rounded-lg flex items-center justify-center mb-2 mx-auto">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <p className="text-white text-base font-medium">Perfect for business & tourists</p>
              </div>

              {/* Benefit 5 */}
              <div className="bg-violet-600/30 backdrop-blur-md border border-violet-400/30 rounded-xl p-4 text-center">
                <div className="bg-violet-500 w-10 h-10 rounded-lg flex items-center justify-center mb-2 mx-auto">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <p className="text-white text-base font-medium">Enhances wellness & recovery</p>
              </div>

              {/* Benefit 6 */}
              <div className="bg-fuchsia-600/30 backdrop-blur-md border border-fuchsia-400/30 rounded-xl p-4 text-center">
                <div className="bg-fuchsia-500 w-10 h-10 rounded-lg flex items-center justify-center mb-2 mx-auto">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
                <p className="text-white text-base font-medium">Luxury beyond traditional services</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PresentationSlide>,

    // Slide 4: Sleeping Capsules
    <PresentationSlide
      key="capsules"
      background="https://images.unsplash.com/photo-1627750673161-02af15c7c722?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080"
      className="relative"
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40 pointer-events-none" />

      <div className="relative z-10 flex-1 flex items-center justify-center px-12 py-10">
        <div className="max-w-7xl w-full">

          {/* Title Section */}
          <div className="mb-8 text-center">
            <h1 className="text-6xl font-bold text-white mb-3 drop-shadow-2xl">
              Sleeping Capsules
            </h1>
            <p className="text-2xl text-white/90">
              Private comfort zones for the modern traveler
            </p>
          </div>

          {/* Split Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-[55%_45%] gap-8 items-start">

            {/* Left Side - Image + Amenities */}
            <div className="space-y-6">
              {/* Image */}
              <div className="w-full">
                <div className="relative w-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10">
                  <img
                    src="/capsu.jpeg"
                    alt="Luxury Sleeping Capsule"
                    className="w-full h-auto block object-cover"
                  />
                </div>
              </div>

              {/* Premium Amenities Section - Below Image */}
              <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur-md rounded-2xl p-6 border border-yellow-400/30 shadow-xl">
                <h3 className="text-white font-bold text-xl mb-4 flex items-center gap-2">
                  Premium Amenities Included
                </h3>
                <div className="grid grid-cols-4 gap-3">
                  {[
                    "Bedding",
                    "Fresh Towels",
                    "Toiletries Kit",
                    "Reading Light",
                    "Alarm Service",
                    "Slippers",
                    "Eye Mask",
                    "Media Screen"
                  ].map((amenity, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                      <span className="text-white/90 text-sm font-medium">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Side - Features Only */}
            <div className="space-y-3">

              {/* Feature Cards Grid - 2 Columns */}
              <div className="grid grid-cols-2 gap-3">
                {/* Privacy & Security */}
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 hover:bg-white/15 transition-all">
                  <div className="flex items-start gap-3">
                    <div className="bg-purple-600 w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Lock className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-base mb-1">Privacy & Security</h3>
                      <p className="text-white text-sm leading-relaxed">
                        Soundproofed lockable capsules for undisturbed rest
                      </p>
                    </div>
                  </div>
                </div>

                {/* Smart Connectivity */}
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 hover:bg-white/15 transition-all">
                  <div className="flex items-start gap-3">
                    <div className="bg-blue-600 w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Wifi className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-base mb-1">Smart Connectivity</h3>
                      <p className="text-white text-sm leading-relaxed">
                        Ultra-fast Wi-Fi and wireless device charging
                      </p>
                    </div>
                  </div>
                </div>

                {/* Ambient Control */}
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 hover:bg-white/15 transition-all">
                  <div className="flex items-start gap-3">
                    <div className="bg-indigo-600 w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Sun className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-base mb-1">Ambient Control</h3>
                      <p className="text-white text-sm leading-relaxed">
                        Customizable LED lighting with blackout modes
                      </p>
                    </div>
                  </div>
                </div>

                {/* Smart Storage */}
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 hover:bg-white/15 transition-all">
                  <div className="flex items-start gap-3">
                    <div className="bg-pink-600 w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Boxes className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-base mb-1">Smart Storage</h3>
                      <p className="text-white text-sm leading-relaxed">
                        Internal secure luggage compartments with digital locks
                      </p>
                    </div>
                  </div>
                </div>

                {/* Climate Control */}
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 hover:bg-white/15 transition-all">
                  <div className="flex items-start gap-3">
                    <div className="bg-violet-600 w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Wind className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-base mb-1">Climate Control</h3>
                      <p className="text-white text-sm leading-relaxed">
                        Independent air filtration and ventilation systems
                      </p>
                    </div>
                  </div>
                </div>

                {/* Power Solutions */}
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 hover:bg-white/15 transition-all">
                  <div className="flex items-start gap-3">
                    <div className="bg-fuchsia-600 w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Battery className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-base mb-1">Power Solutions</h3>
                      <p className="text-white text-sm leading-relaxed">
                        Universal outlets and high-speed USB-C ports
                      </p>
                    </div>
                  </div>
                </div>

                {/* Flexible Packages */}
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 hover:bg-white/15 transition-all">
                  <div className="flex items-start gap-3">
                    <div className="bg-purple-500 w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-base mb-1">Flexible Packages</h3>
                      <p className="text-white text-sm leading-relaxed">
                        Pay-per-hour, half-day, or full-day rental options
                      </p>
                    </div>
                  </div>
                </div>

                {/* Quick Access */}
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 hover:bg-white/15 transition-all">
                  <div className="flex items-start gap-3">
                    <div className="bg-blue-500 w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-base mb-1">Quick Access</h3>
                      <p className="text-white text-sm leading-relaxed">
                        App-integrated digital check-in and checkout
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PresentationSlide>,

    // Slide 5: Spa & Wellness
    <PresentationSlide
      key="spa"
      background="/spa.jpeg"
    >
      <div className="flex-1 flex items-center justify-center px-16 py-16">
        <div className="max-w-7xl w-full">
          <h1 className="text-6xl font-bold text-white mb-4 text-center">
            Spa & Wellness Center
          </h1>
          <p className="text-2xl text-white/80 text-center mb-14">
            Rejuvenate your journey with premium wellness
            experiences
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8">
              <Waves className="w-14 h-14 text-blue-400 mb-4" />
              <h3 className="text-2xl text-white mb-4">
                Signature Treatments
              </h3>
              <ul className="space-y-3 text-white/90">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span>Full Body Massage (60/90 min)</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span>Deep Tissue Therapy</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span>Hot Stone Massage</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span>Aromatherapy Sessions</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span>Thai Traditional Massage</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8">
              <Heart className="w-14 h-14 text-pink-400 mb-4" />
              <h3 className="text-2xl text-white mb-4">
                Express Services
              </h3>
              <ul className="space-y-3 text-white/90">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span>Back & Shoulder Relief (30 min)</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span>Foot Reflexology</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span>Head & Neck Massage</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span>Hand & Arm Therapy</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span>Quick Relaxation (15 min)</span>
                </li>
              </ul>
            </div>
          </div>


        </div>
      </div>
    </PresentationSlide>,

    // Slide 6: Target Audience
    <PresentationSlide
      key="audience"
      background="https://images.unsplash.com/photo-1627750673161-02af15c7c722?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXJwb3J0JTIwbG91bmdlJTIwbHV4dXJ5fGVufDF8fHx8MTc3ODIyNTk0MHww&ixlib=rb-4.1.0&q=80&w=1080"
      className="relative"
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50 pointer-events-none" />

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-10 py-8">
        <div className="max-w-7xl w-full">

          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-white mb-3 drop-shadow-2xl">
              Our Target Audience
            </h1>
            <div className="w-50 h-1.6 bg-gradient-to-r from-purple-400 to-blue-400 mx-auto rounded-full"></div>
          </div>

          {/* 4 Cards in Horizontal Row */}
          <div className="grid grid-cols-4 gap-5">

            {/* Transit Passengers */}
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all h-full flex flex-col">
              <div className="bg-blue-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                <Plane className="w-8 h-8 text-blue-400" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-3 text-center">
                Transit Passengers
              </h2>
              <p className="text-white/85 text-base leading-relaxed mb-4 text-center flex-grow">
                Long layovers made comfortable with rest and wellness options
              </p>
              <ul className="space-y-2 text-white/75 text-base">
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1">•</span>
                  <span>International connecting flights</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1">•</span>
                  <span>Extended waiting (4-12 hours)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1">•</span>
                  <span>Need for rest & refreshment</span>
                </li>
              </ul>
            </div>

            {/* Business Travelers */}
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all h-full flex flex-col">
              <div className="bg-purple-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                <Briefcase className="w-8 h-8 text-purple-400" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-3 text-center">
                Business Travelers
              </h2>
              <p className="text-white/85 text-base leading-relaxed mb-4 text-center flex-grow">
                Quick relaxation between meetings and flights
              </p>
              <ul className="space-y-2 text-white/75 text-base">
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span>Frequent flyers requiring rest</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span>Pre-meeting refreshment</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1">•</span>
                  <span>Jet lag recovery services</span>
                </li>
              </ul>
            </div>

            {/* Airport Visitors */}
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all h-full flex flex-col">
              <div className="bg-indigo-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                <Globe className="w-8 h-8 text-indigo-400" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-3 text-center">
                Airport Visitors
              </h2>
              <p className="text-white/85 text-base leading-relaxed mb-4 text-center flex-grow">
                Premium experience for those greeting or seeing off travelers
              </p>
              <ul className="space-y-2 text-white/75 text-base">
                <li className="flex items-start gap-2">
                  <span className="text-indigo-400 mt-1">•</span>
                  <span>Family members and friends</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-400 mt-1">•</span>
                  <span>Early arrivals before flight</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-400 mt-1">•</span>
                  <span>VIP lounge alternative</span>
                </li>
              </ul>
            </div>

            {/* Wellness Seekers */}
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all h-full flex flex-col">
              <div className="bg-pink-500/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                <Heart className="w-8 h-8 text-pink-400" />
              </div>
              <h2 className="text-3xl font-bold text-white mb-3 text-center">
                Wellness Seekers
              </h2>
              <p className="text-white/85 text-base leading-relaxed mb-4 text-center flex-grow">
                Travelers prioritizing health and self-care during journeys
              </p>
              <ul className="space-y-2 text-white/75 text-base">
                <li className="flex items-start gap-2">
                  <span className="text-pink-400 mt-1">•</span>
                  <span>Stress relief during travel</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-400 mt-1">•</span>
                  <span>Premium spa enthusiasts</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-pink-400 mt-1">•</span>
                  <span>Holistic wellness focus</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </PresentationSlide>,

    // Slide 7: Benefits & Value
    <PresentationSlide
      key="benefits"
      background="https://images.unsplash.com/photo-1627750673161-02af15c7c722?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXJwb3J0JTIwbG91bmdlJTIwbHV4dXJ5fGVufDF8fHx8MTc3ODIyNTk0MHww&ixlib=rb-4.1.0&q=80&w=1080"
      className="bg-gradient-to-br from-purple-900 via-pink-900 to-rose-900"
    >
      <div className="flex-1 flex items-center justify-center px-16 py-16">
        <div className="max-w-7xl w-full">
          <h1 className="text-6xl font-bold text-white mb-4 text-center">
            Strategic Benefits
          </h1>
          <p className="text-2xl text-white/80 text-center mb-10">
            Value proposition for Abu Dhabi Airport
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl text-white mb-4">
                Revenue Generation
              </h3>
              <ul className="space-y-3 text-white/90">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span>
                    Additional income stream for airport
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span>Premium service pricing model</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span>Retail opportunities integration</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8">
              <div className="bg-gradient-to-br from-blue-500 to-indigo-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl text-white mb-4">
                Enhanced Reputation
              </h3>
              <ul className="space-y-3 text-white/90">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span>World-class passenger amenities</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span>Competitive advantage in region</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span>Award-winning facilities</span>
                </li>
              </ul>
            </div>

            <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-8">
              <div className="bg-gradient-to-br from-indigo-500 to-purple-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl text-white mb-4">
                Passenger Satisfaction
              </h3>
              <ul className="space-y-3 text-white/90">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span>Improved travel experience</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span>Higher customer retention</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400 mt-1 flex-shrink-0" />
                  <span>Positive reviews and ratings</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-600/30 to-pink-600/30 backdrop-blur-lg border border-white/20 rounded-3xl p-10">
            <h3 className="text-3xl text-white mb-8 text-center">
              Why Choose V Elements?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-white text-lg mb-2">
                    Proven Track Record
                  </h4>
                  <p className="text-white/80">
                    12+ years of hospitality excellence in Abu
                    Dhabi
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-white text-lg mb-2">
                    Local Expertise
                  </h4>
                  <p className="text-white/80">
                    Deep understanding of UAE market and culture
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-white text-lg mb-2">
                    Professional Team
                  </h4>
                  <p className="text-white/80">
                    Trained specialists in hospitality and
                    wellness
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle2 className="w-6 h-6 text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-white text-lg mb-2">
                    Quality Standards
                  </h4>
                  <p className="text-white/80">
                    Commitment to impeccable service delivery
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PresentationSlide>,

    // Slide 8: Contact & Next Steps
    <PresentationSlide
      key="contact"
      background="/la.jpeg"
      className="bg-gradient-to-br from-indigo-950 via-purple-950 to-pink-950"
    >
      <div className="flex-1 flex flex-col items-center justify-center px-16 py-16">
        <div className="max-w-5xl w-full text-center">
          <h1 className="text-7xl font-bold text-white mb-3">
            Let's Transform Travel
          </h1>
          <div className="w-32 h-1 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto mb-8"></div>

          <p className="text-2xl text-white/90 mb-12 leading-relaxed">
            Partner with V Elements Group to bring world-class
            wellness and comfort to Abu Dhabi Airport
          </p>

          <div className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-10 mb-14">
            <h2 className="text-4xl text-white mb-8">
              Contact Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-35 text-left">
              <div>
                <h3 className="text-white mb-4 text-xl">
                  V Elements Group of Management
                </h3>
                <div className="space-y-3 text-white/80">
                  <p className="flex items-center gap-3">
                    <Globe className="w-5 h-5" />
                    Abu Dhabi, United Arab Emirates
                  </p>
                  <p className="flex items-center gap-3">
                    <Users className="w-5 h-5" />
                    Founded 2010 by Chen Lili
                  </p>
                  <p className="flex items-center gap-3">
                    <Award className="w-5 h-5" />
                    12+ Years Excellence
                  </p>
                </div>
              </div>
              <div>
                <h3 className="text-white mb-4 text-xl">
                  Our Expertise
                </h3>
                <div className="space-y-2 text-white/80">
                  <p>✦ Hospitality Management</p>
                  <p>✦ Wellness & Spa Services</p>
                  <p>✦ Tours & Travel</p>
                  <p>✦ Premium Customer Experience</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative group bg-gradient-to-br from-[#928dd7] via-[#cc3f67] to-[#1355f0] text-white px-12 py-8 rounded-2xl inline-block border border-[#d4af37]/40 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.5)]">
            <p className="text-xl mb-2">
              Ready to discuss this opportunity?
            </p>
            <p className="text-3xl font-bold">
              Let's create the future of airport hospitality
              together
            </p>
          </div>

          <div className="mt-12 flex items-center justify-center gap-3 text-white">

            <p className="text-sm">
              V Elements Group of Management - Excellence in
              Hospitality Since 2010
            </p>
          </div>
        </div>
      </div>
    </PresentationSlide>,
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + slides.length) % slides.length,
    );
  };

  // ✅ Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        nextSlide();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevSlide();
      } else if (e.key === "Home") {
        e.preventDefault();
        setCurrentSlide(0);
      } else if (e.key === "End") {
        e.preventDefault();
        setCurrentSlide(slides.length - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [slides.length]);

  return (
    <div className="size-full relative">
      {slides[currentSlide]}

      {/* Navigation */}
      <div className="fixed bottom-3 left-1/2 transform -translate-x-1/2 flex items-center gap-4 bg-black/50 backdrop-blur-md px-6 py-3 rounded-full border border-white/20 z-50">
        <button
          onClick={prevSlide}
          className="text-white hover:text-purple-400 transition-colors p-2 hover:bg-white/10 rounded-full"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <div className="flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-all ${index === currentSlide ? "bg-white w-8" : "bg-white/40 hover:bg-white/60"
                }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <button
          onClick={nextSlide}
          className="text-white hover:text-purple-400 transition-colors p-2 hover:bg-white/10 rounded-full"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Slide Counter */}
      <div className="fixed top-8 right-8 bg-black/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 text-white">
        {currentSlide + 1} / {slides.length}
      </div>

      {/* Keyboard Shortcuts Hint */}
      <div className="fixed bottom-3 right-3 bg-black/30 backdrop-blur-md px-3 py-2 rounded-lg border border-white/10 text-white/60 text-xs">
        <p>← → Navigate</p>
        <p>Home/End First/Last</p>
      </div>
    </div>
  );
}