const LoadingSpinner = ({ message = 'Loading...' }) => (
  <div className="flex flex-col items-center justify-center gap-3 py-10 text-slate-500">
    <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />
    <span className="text-sm font-medium">{message}</span>
  </div>
);

export default LoadingSpinner;
