import { AlertCircle } from "lucide-react";

export const ErrorAlert = ({ message }: { message: string }) => (
  <div className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-red-700 shadow-sm ring-1 ring-red-100">
    <AlertCircle className="h-4 w-4" />
    <span className="text-sm font-medium">{message}</span>
  </div>
);