export const ButtonLoader = ({ message }: { message: string }) => (
  <div className="flex items-center justify-center gap-2 text-sm font-medium">
    <span>{message}</span>
    <span className="relative flex h-4 w-4">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white/70 opacity-75" />
      <span className="relative inline-flex rounded-full h-4 w-4 border-2 border-current border-t-transparent animate-spin" />
    </span>
  </div>
);