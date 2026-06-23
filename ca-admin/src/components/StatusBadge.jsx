import React from 'react';

const StatusBadge = ({ status }) => {
  let colorStyles = '';

  switch (status?.toLowerCase()) {
    case 'active':
    case 'paid':
    case 'completed':
    case 'acknowledged':
      colorStyles = 'bg-green-100 text-green-800 border-green-200';
      break;
    case 'pending':
    case 'not started':
    case 'partial':
      colorStyles = 'bg-yellow-100 text-yellow-800 border-yellow-200';
      break;
    case 'in progress':
    case 'prepared':
    case 'preparation':
      colorStyles = 'bg-blue-100 text-blue-800 border-blue-200';
      break;
    case 'inactive':
    case 'overdue':
    case 'rejected':
    case 'rework':
      colorStyles = 'bg-red-100 text-red-800 border-red-200';
      break;
    case 'documents received':
      colorStyles = 'bg-purple-100 text-purple-800 border-purple-200';
      break;
    case 'review':
      colorStyles = 'bg-orange-100 text-orange-800 border-orange-200';
      break;
    case 'filed':
      colorStyles = 'bg-indigo-100 text-indigo-800 border-indigo-200';
      break;
    default:
      colorStyles = 'bg-gray-100 text-gray-800 border-gray-200';
  }

  return (
    <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${colorStyles}`}>
      {status}
    </span>
  );
};

export default StatusBadge;
