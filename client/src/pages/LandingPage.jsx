import { Link } from 'react-router-dom';
import { Leaf, Activity, Droplets, Wind, BarChart3, Bot, Thermometer, ArrowRight } from 'lucide-react';

const features = [
  {
    icon: Thermometer,
    title: 'Real-time Monitoring',
    description: 'Track temperature, moisture, gas, and fill levels live from your compost bin with IoT sensors.',
  },
  {
    icon: Activity,
    title: 'Phase Detection',
    description: 'Automatically identifies composting phases — mesophilic, thermophilic, cooling, and curing.',
  },
  {
    icon: Wind,
    title: 'Smart Alerts',
    description: 'Get instant warnings when conditions go out of range, with actionable suggestions to fix them.',
  },
  {
    icon: Bot,
    title: 'AI Chatbot',
    description: 'Ask our composting AI assistant anything — from troubleshooting odors to optimal C:N ratios.',
  },
];

const steps = [
  {
    num: '01',
    title: 'Sensors Collect',
    description: 'ESP32-powered sensors measure temperature, moisture, gas levels, and fill height in real time.',
    icon: Droplets,
  },
  {
    num: '02',
    title: 'Cloud Analyzes',
    description: 'Data streams to the cloud where our engine detects phases, triggers alerts, and generates insights.',
    icon: BarChart3,
  },
  {
    num: '03',
    title: 'You Act',
    description: 'View your dashboard, follow smart suggestions, and ask the chatbot — composting made effortless.',
    icon: Activity,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">
              Compost<span className="text-emerald-600">IQ</span>
            </span>
          </div>
          <Link
            to="/login"
            className="px-5 py-2.5 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors"
          >
            Sign In
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-green-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium mb-6">
              <Leaf className="w-4 h-4" />
              IoT-Powered Composting
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Smart Composting,{' '}
              <span className="text-emerald-600">Simplified</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-2xl">
              Monitor your compost bin in real time with IoT sensors. Get AI-powered insights,
              phase detection, and smart alerts — all from one beautiful dashboard.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link
                to="/login"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-emerald-600 text-white rounded-xl text-base font-semibold hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200"
              >
                Get Started
                <ArrowRight className="w-5 h-5" />
              </Link>
              <a
                href="#features"
                className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-gray-200 text-gray-700 rounded-xl text-base font-semibold hover:border-emerald-300 hover:text-emerald-700 transition-colors"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* Floating stats */}
          <div className="mt-16 grid grid-cols-3 gap-4 max-w-lg">
            {[
              { value: '60%', label: 'Faster Composting' },
              { value: '24/7', label: 'Live Monitoring' },
              { value: 'AI', label: 'Powered Insights' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                <div className="text-2xl font-bold text-emerald-600">{value}</div>
                <div className="text-xs text-gray-500 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Everything You Need for{' '}
              <span className="text-emerald-600">Smart Composting</span>
            </h2>
            <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
              From real-time sensor data to AI-powered advice, CompostIQ gives you full control
              over your composting process.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all"
              >
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-emerald-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              How It <span className="text-emerald-600">Works</span>
            </h2>
            <p className="mt-4 text-lg text-gray-500">
              Three simple steps to smarter composting
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map(({ num, title, description, icon: Icon }) => (
              <div key={num} className="relative text-center p-8">
                <div className="text-6xl font-black text-emerald-100 mb-4">{num}</div>
                <div className="w-16 h-16 bg-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
                <p className="text-gray-500">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-emerald-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Compost Smarter?
          </h2>
          <p className="text-emerald-100 text-lg mb-10 max-w-2xl mx-auto">
            Join the future of sustainable waste management. Monitor, analyze, and optimize your
            composting — all in one place.
          </p>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 px-10 py-4 bg-white text-emerald-700 rounded-xl text-lg font-bold hover:bg-emerald-50 transition-colors shadow-xl"
          >
            Get Started Now
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white">
                Compost<span className="text-emerald-400">IQ</span>
              </span>
            </div>
            <p className="text-sm text-gray-500">
              Built with care for Hackathon 2026 &mdash; Team Reckon
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
