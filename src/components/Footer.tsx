import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-2">Sofiat Daud</h3>
            <p className="text-gray-400">Public Health Professional</p>
          </div>
          
          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-400 flex items-center justify-center gap-2">
              Made with <Heart className="w-4 h-4 text-red-500" fill="currentColor" /> for healthier communities
            </p>
            <p className="text-gray-500 text-sm mt-2">
              © 2024 Sofiat Daud. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}