import { X } from 'lucide-react';
import { useLibrary } from '../hooks/useLibrary';
import './Notifications.css';

export function Notifications() {
  const { notifications, removeNotification } = useLibrary();

  if (notifications.length === 0) return null;

  return (
    <div className="notifications">
      {notifications.map(notification => (
        <div 
          key={notification.id}
          className={`notification notification--${notification.type}`}
        >
          <div className="notification__content">
            <div className="notification__message">
              {notification.message}
            </div>
          </div>
          <button
            className="notification__close"
            onClick={() => removeNotification(notification.id)}
            aria-label="Close notification"
          >
            <X size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}
