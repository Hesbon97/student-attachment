import { CheckCircle, Clock, XCircle } from 'lucide-react';
import { Application } from '../types';

interface ApplicationStatusProps {
  application: Application;
}

export function ApplicationStatus({ application }: ApplicationStatusProps) {
  const statusConfig = {
    pending: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-200',
      icon: Clock,
      color: 'text-yellow-600',
      label: 'Pending',
      description: 'Awaiting company review'
    },
    accepted: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      icon: CheckCircle,
      color: 'text-green-600',
      label: 'Accepted',
      description: 'Congratulations! Your application was accepted'
    },
    rejected: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      icon: XCircle,
      color: 'text-red-600',
      label: 'Rejected',
      description: 'Your application was not selected at this time'
    }
  };

  const config = statusConfig[application.status];
  const Icon = config.icon;

  const appliedDate = new Date(application.appliedAt).toLocaleDateString();

  return (
    <div className={`${config.bg} border ${config.border} rounded-lg p-4`}>
      <div className="flex items-start gap-3">
        <Icon className={`w-6 h-6 ${config.color} flex-shrink-0 mt-0.5`} />
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <h3 className={`font-medium ${config.color}`}>{config.label}</h3>
            <span className="text-gray-600 text-sm">Applied: {appliedDate}</span>
          </div>
          <p className="text-gray-700 text-sm mb-2">{config.description}</p>
          {application.companyNotes && (
            <div className="bg-white bg-opacity-50 rounded p-2 mt-2 border-l-2" style={{borderColor: config.color.replace('text-', '').replace('-600', '-400')}}>
              <p className="text-gray-700 text-sm">
                <strong>Company Notes:</strong> {application.companyNotes}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
