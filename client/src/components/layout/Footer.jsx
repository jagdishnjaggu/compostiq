import { Leaf } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-emerald-600 rounded-md flex items-center justify-center">
              <Leaf className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm font-semibold text-gray-700">
              Compost<span className="text-emerald-600">IQ</span>
            </span>
          </div>
          <p className="text-xs text-gray-500">
            Built for Hackathon 2026 &mdash; Smart Composting, Simplified
          </p>
          <p className="text-xs text-gray-400">
            &copy; {new Date().getFullYear()} Team Reckon
          </p>
        </div>
      </div>
    </footer>
  );
}
