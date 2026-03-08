import { useState, useEffect } from 'react';
import { WifiOff, Upload, X } from 'lucide-react';
import { toast } from 'sonner';

export function OfflineApplicationsIndicator() {
  const [offlineApps, setOfflineApps] = useState<any[]>([]);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    // Check for offline applications
    const checkOfflineApps = () => {
      try {
        const apps = JSON.parse(localStorage.getItem('offlineApplications') || '[]');
        setOfflineApps(apps);
      } catch (error) {
        console.error('Error checking offline applications:', error);
      }
    };

    checkOfflineApps();

    // Listen for network changes
    const handleOnline = () => {
      if (offlineApps.length > 0) {
        toast.success('Connection restored! Your offline applications will be synced.');
      }
    };

    window.addEventListener('online', handleOnline);
    return () => window.removeEventListener('online', handleOnline);
  }, [offlineApps.length]);

  if (offlineApps.length === 0) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-40">
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg shadow-lg max-w-sm">
        <div className="p-4">
          <div className="flex items-center gap-3 mb-2">
            <WifiOff className="w-5 h-5 text-yellow-600" />
            <h3 className="text-yellow-900 font-medium">Offline Applications</h3>
          </div>
          <p className="text-yellow-700 text-sm mb-3">
            You have {offlineApps.length} application(s) saved locally. They will be submitted when you're back online.
          </p>
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="text-yellow-800 text-sm underline hover:no-underline"
          >
            {showDetails ? 'Hide' : 'Show'} Details
          </button>
          
          {showDetails && (
            <div className="mt-3 space-y-2 max-h-40 overflow-y-auto">
              {offlineApps.map((app, index) => (
                <div key={index} className="text-xs text-yellow-700 bg-yellow-100 rounded p-2">
                  <div className="font-medium">{app.studentName}</div>
                  <div>Applied to: {app.companyName}</div>
                  <div>Status: {app.status}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
