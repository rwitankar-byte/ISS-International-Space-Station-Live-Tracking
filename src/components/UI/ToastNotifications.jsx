import { Toaster } from 'react-hot-toast';

function ToastNotifications() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        className: 'dark:bg-slate-900 dark:text-white',
        duration: 3000,
      }}
    />
  );
}

export default ToastNotifications;
