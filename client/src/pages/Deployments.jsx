import { useEffect, useRef } from 'react';
import { MapPin, Wifi, CheckCircle, Clock } from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const deployments = [
  {
    id: 1,
    name: 'Organic Agro Farm — Jodhpur',
    location: 'Jodhpur, Rajasthan, India',
    lat: 26.195461,
    lng: 72.892568,
    status: 'active',
    sensors: 4,
    since: 'March 2026',
    description: 'Pilot deployment at Organic Agro Farm. Monitoring compost bins with full DS18B20, moisture, MQ-135, and ultrasonic sensor suite.',
    mapLink: 'https://maps.app.goo.gl/aQ65DXAZCQmMxKSp6',
  },
  {
    id: 2,
    name: 'Fusha Ram Ji Ki Dhani',
    location: 'Jodhpur, Rajasthan, India',
    lat: 26.182969,
    lng: 72.881495,
    status: 'planned',
    sensors: 4,
    since: 'Coming Q3 2026',
    description: 'Planned deployment at a local farm. Full sensor suite installation for composting monitoring.',
    mapLink: 'https://maps.app.goo.gl/xEQB3VL69KLfQ2ZY7',
  },
  {
    id: 3,
    name: 'Narayan Ji Ka Farm',
    location: 'Jodhpur, Rajasthan, India',
    lat: 26.217492,
    lng: 72.910589,
    status: 'planned',
    sensors: 4,
    since: 'Coming Q4 2026',
    description: 'Planned deployment at Narayan Ji\'s farm for large-scale composting trials and monitoring.',
    mapLink: 'https://maps.app.goo.gl/RosYgtYJmDPG5JgU9',
  },
];

const statusConfig = {
  active: { label: 'Active', bg: 'bg-emerald-100', text: 'text-emerald-700', icon: CheckCircle, dot: 'bg-emerald-500' },
  planned: { label: 'Planned', bg: 'bg-amber-100', text: 'text-amber-700', icon: Clock, dot: 'bg-amber-500' },
};

function DeploymentCard({ deployment }) {
  const status = statusConfig[deployment.status];
  const StatusIcon = status.icon;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className={`w-2.5 h-2.5 rounded-full ${status.dot} ${deployment.status === 'active' ? 'animate-pulse' : ''}`} />
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${status.bg} ${status.text}`}>
            {status.label}
          </span>
        </div>
        <Wifi className={`w-4 h-4 ${deployment.status === 'active' ? 'text-emerald-500' : 'text-gray-300'}`} />
      </div>

      <h3 className="font-bold text-gray-900 mb-1">{deployment.name}</h3>
      <div className="flex items-center gap-1 text-xs text-gray-500 mb-3">
        <MapPin className="w-3 h-3" />
        {deployment.location}
      </div>

      <p className="text-sm text-gray-600 mb-4">{deployment.description}</p>

      <div className="flex items-center justify-between text-xs text-gray-400 pt-3 border-t border-gray-100">
        <span>{deployment.sensors} sensors</span>
        {deployment.mapLink && (
          <a
            href={deployment.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-600 hover:text-emerald-700 font-medium"
          >
            View on Maps
          </a>
        )}
      </div>
      <div className="text-xs text-gray-400 mt-1">{deployment.since}</div>
    </div>
  );
}

export default function Deployments() {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);

  useEffect(() => {
    if (mapInstance.current) return;

    mapInstance.current = L.map(mapRef.current, {
      scrollWheelZoom: true,
    }).setView([26.198, 72.895], 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 18,
    }).addTo(mapInstance.current);

    deployments.filter(d => d.lat !== 0 && d.lng !== 0).forEach((d) => {
      const color = d.status === 'active' ? '#10b981' : '#f59e0b';
      const icon = L.divIcon({
        html: `<div style="background:${color};width:16px;height:16px;border-radius:50%;border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.35);"></div>`,
        className: '',
        iconSize: [16, 16],
        iconAnchor: [8, 8],
      });

      L.marker([d.lat, d.lng], { icon })
        .addTo(mapInstance.current)
        .bindPopup(`
          <div style="font-family:system-ui;min-width:200px;">
            <strong style="font-size:14px;">${d.name}</strong><br/>
            <span style="color:#6b7280;font-size:12px;">${d.location}</span><br/>
            <span style="display:inline-block;margin-top:6px;padding:2px 8px;border-radius:9999px;font-size:11px;font-weight:600;background:${d.status === 'active' ? '#d1fae5' : '#fef3c7'};color:${d.status === 'active' ? '#065f46' : '#92400e'};">
              ${d.status === 'active' ? 'Active' : 'Planned'}
            </span>
          </div>
        `)
        .openPopup();
    });

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, []);

  const activeCount = deployments.filter(d => d.status === 'active').length;
  const plannedCount = deployments.filter(d => d.status === 'planned').length;
  const totalSensors = deployments.reduce((sum, d) => sum + d.sensors, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium mb-4">
          <MapPin className="w-4 h-4" />
          Live Deployments
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
          Deployment <span className="text-emerald-600">Map</span>
        </h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Track where CompostIQ systems are installed and operating across India.
          Each pin represents a real or planned composting monitoring site.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 max-w-md mx-auto mb-8">
        <div className="text-center p-3 bg-emerald-50 rounded-xl border border-emerald-200">
          <div className="text-2xl font-bold text-emerald-600">{activeCount}</div>
          <div className="text-xs text-emerald-700">Active</div>
        </div>
        <div className="text-center p-3 bg-amber-50 rounded-xl border border-amber-200">
          <div className="text-2xl font-bold text-amber-600">{plannedCount}</div>
          <div className="text-xs text-amber-700">Planned</div>
        </div>
        <div className="text-center p-3 bg-blue-50 rounded-xl border border-blue-200">
          <div className="text-2xl font-bold text-blue-600">{totalSensors}</div>
          <div className="text-xs text-blue-700">Sensors</div>
        </div>
      </div>

      {/* Map */}
      <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-md mb-8">
        <div ref={mapRef} className="h-[450px] w-full" />
      </div>

      {/* Deployment Cards */}
      <h2 className="text-xl font-bold text-gray-900 mb-4">All Sites</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {deployments.map((d) => (
          <DeploymentCard key={d.id} deployment={d} />
        ))}
      </div>
    </div>
  );
}
