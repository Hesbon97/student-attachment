import { useState, useEffect } from 'react';
import { Wifi, WifiOff, Database, AlertTriangle } from 'lucide-react';
import { useMockData } from '../firebase';

export function FirebaseStatusIndicator() {
  const [isFirebaseConnected, setIsFirebaseConnected] = useState<boolean | null>(null);
  const mockMode = useMockData();

  useEffect(() => {
    // Check Firebase connection status
    const checkConnection = async () => {
      try {
        const { useMockData } = await import('../firebase');
        if (useMockData()) {
          setIsFirebaseConnected(false);
        } else {
          setIsFirebaseConnected(true);
        }
      } catch (error) {
        setIsFirebaseConnected(false);
      }
    };

    checkConnection();

    // Listen for network changes
    const handleOnline = () => {
      setIsFirebaseConnected(true);
    };

    const handleOffline = () => {
      setIsFirebaseConnected(false);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isFirebaseConnected === null) {
    return null; // Still checking
  }

  if (mockMode) {
    return (
      <div className="fixed top-20 right-4 z-40">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg shadow-lg p-3 max-w-xs">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-yellow-600" />
            <span className="text-yellow-800 text-sm font-medium">Mock Data Mode</span>
          </div>
          <p className="text-yellow-700 text-xs mt-1">
            Firebase unavailable - using local data
          </p>
        </div>
      </div>
    );
  }

  if (!isFirebaseConnected) {
    return (
      <div className="fixed top-20 right-4 z-40">
        <div className="bg-red-50 border border-red-200 rounded-lg shadow-lg p-3 max-w-xs">
          <div className="flex items-center gap-2">
            <WifiOff className="w-4 h-4 text-red-600" />
            <span className="text-red-800 text-sm font-medium">Offline Mode</span>
          </div>
          <p className="text-red-700 text-xs mt-1">
            No connection to Firebase
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed top-20 right-4 z-40">
      <div className="bg-green-50 border border-green-200 rounded-lg shadow-lg p-3 max-w-xs">
        <div className="flex items-center gap-2">
          <Wifi className="w-4 h-4 text-green-600" />
          <span className="text-green-800 text-sm font-medium">Connected</span>
        </div>
        <p className="text-green-700 text-xs mt-1">
          Firebase connected
        </p>
      </div>
    </div>
  );
}
