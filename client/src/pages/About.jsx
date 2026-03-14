import { Leaf, Cpu, Database, Globe, Bot, Wifi, Linkedin, ExternalLink } from 'lucide-react';

const teamMembers = [
  {
    name: 'Aryan Jangid',
    role: 'Team Lead — R&D, IoT Development',
    initials: 'AJ',
    linkedin: 'https://www.linkedin.com/in/aryan-jangid-024a2538a',
    gradient: 'from-orange-400 to-red-500',
  },
  {
    name: 'Kanak Sharma',
    role: 'IoT Engineer',
    initials: 'KS',
    linkedin: 'https://www.linkedin.com/in/kanak-sharma-068a7b333',
    gradient: 'from-blue-400 to-indigo-500',
  },
  {
    name: 'Jagdish Patel',
    role: 'Web Developer & Product Manager',
    initials: 'JP',
    linkedin: 'https://www.linkedin.com/in/jagdish-patel-143585328',
    gradient: 'from-emerald-400 to-teal-500',
  },
];

const techStack = [
  { name: 'React', desc: 'Frontend UI', icon: Globe },
  { name: 'Node.js', desc: 'Backend API', icon: Cpu },
  { name: 'MongoDB', desc: 'Database', icon: Database },
  { name: 'ESP32', desc: 'IoT Controller', icon: Wifi },
  { name: 'Socket.io', desc: 'Real-time Data', icon: Globe },
  { name: 'Gemini AI', desc: 'Chatbot Engine', icon: Bot },
];

const sensors = [
  { name: 'DS18B20', type: 'Temperature', desc: 'Tracks composting phases (mesophilic to thermophilic) to evaluate microbial activity' },
  { name: 'Capacitive', type: 'Moisture', desc: 'Accurate moisture readings without corrosion — prevents anaerobic zones' },
  { name: 'MQ-135', type: 'Gas Sensing', desc: 'VOC/Ammonia/malodour proxy — early warning for anaerobic decomposition' },
  { name: 'HC-SR04', type: 'Ultrasonic', desc: 'Fill-level and bulking detection — triggers alerts when bin is full' },
];

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Project Description */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium mb-4">
          <Leaf className="w-4 h-4" />
          Hackathon 2026 — Team Reckon
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
          About Compost<span className="text-emerald-600">IQ</span>
        </h1>
        <p className="text-lg text-gray-500 max-w-3xl mx-auto">
          CompostIQ is an IoT-powered smart composting solution that combines real-time sensor
          monitoring with cloud analytics and AI-driven insights. Our mission is to make composting
          more efficient, accessible, and data-driven — from small farms to large-scale operations.
        </p>
      </div>

      {/* The Problem & Solution */}
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        <div className="bg-red-50 rounded-2xl p-8 border border-red-100">
          <h2 className="text-xl font-bold text-red-900 mb-4">The Problem</h2>
          <ul className="space-y-3 text-red-800">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 flex-shrink-0" />
              Traditional composting relies on guesswork and manual checks
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 flex-shrink-0" />
              Anaerobic conditions create methane and foul odors undetected
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 flex-shrink-0" />
              Incorrect moisture and temperature slow down decomposition significantly
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 flex-shrink-0" />
              No easy way to know when compost is ready or what phase it is in
            </li>
          </ul>
        </div>

        <div className="bg-emerald-50 rounded-2xl p-8 border border-emerald-100">
          <h2 className="text-xl font-bold text-emerald-900 mb-4">Our Solution</h2>
          <ul className="space-y-3 text-emerald-800">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 flex-shrink-0" />
              IoT sensors continuously monitor temperature, moisture, gas, and fill level
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 flex-shrink-0" />
              Cloud-based analysis detects composting phases and generates smart alerts
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 flex-shrink-0" />
              AI chatbot provides expert advice tailored to your bin's current conditions
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 flex-shrink-0" />
              Beautiful dashboard makes data actionable — no expertise required
            </li>
          </ul>
        </div>
      </div>

      {/* Hardware / Sensors */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-2">The Hardware</h2>
        <p className="text-center text-gray-500 mb-8">ESP32-powered sensor suite for reliable field telemetry</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {sensors.map(({ name, type, desc }) => (
            <div key={name} className="p-5 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="inline-block px-2.5 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-xs font-bold mb-3">
                {name}
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{type}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Team */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-2">Meet the Team</h2>
        <p className="text-center text-gray-500 mb-8">The people behind CompostIQ</p>
        <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto">
          {teamMembers.map(({ name, role, initials, linkedin, gradient }) => (
            <div key={name} className="text-center group">
              <div className={`w-24 h-24 bg-gradient-to-br ${gradient} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-105 transition-transform`}>
                <span className="text-2xl font-bold text-white">{initials}</span>
              </div>
              <h3 className="font-bold text-gray-900 text-lg">{name}</h3>
              <p className="text-sm text-gray-500 mb-3">{role}</p>
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-full text-xs font-medium hover:bg-blue-100 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                LinkedIn
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 text-center mb-2">Tech Stack</h2>
        <p className="text-center text-gray-500 mb-8">Built with modern, production-grade technologies</p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {techStack.map(({ name, desc, icon: Icon }) => (
            <div
              key={name}
              className="text-center p-4 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Icon className="w-6 h-6 text-gray-600" />
              </div>
              <h3 className="font-semibold text-gray-900 text-sm">{name}</h3>
              <p className="text-xs text-gray-400">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
