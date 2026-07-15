interface Props {
  className?: string;
  width?: string | number;
  height?: string | number;
  rounded?: "sm" | "md" | "lg" | "xl" | "full";
}

const roundedMap = {
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  full: "rounded-full",
};

export function Skeleton({ className = "", width, height, rounded = "lg" }: Props) {
  return (
    <div
      className={`animate-pulse bg-(--bg-hover) ${roundedMap[rounded]} ${className}`}
      style={{ width, height }}
    />
  );
}

export function ConversationSkeleton() {
  return (
    <div className="flex items-center gap-2 px-3 py-2">
      <Skeleton width={12} height={12} rounded="full" />
      <Skeleton className="flex-1" height={14} />
    </div>
  );
}

export function SidebarSkeleton() {
  return (
    <div className="flex flex-col gap-1 px-2.5 py-2">
      {Array.from({ length: 8 }).map((_, i) => (
        <ConversationSkeleton key={i} />
      ))}
    </div>
  );
}

export function MessageSkeleton({ isUser = false }: { isUser?: boolean }) {
  return (
    <div className={`flex gap-3 py-4 ${isUser ? "justify-end" : ""}`}>
      {!isUser && (
        <Skeleton width={24} height={24} rounded="full" className="shrink-0 mt-0.5" />
      )}
      <div className={`flex flex-col gap-2 ${isUser ? "items-end" : ""} max-w-[70%]`}>
        <Skeleton className="w-24" height={12} />
        <Skeleton className="w-full" height={14} />
        <Skeleton className="w-4/5" height={14} />
      </div>
    </div>
  );
}

export function ChatSkeleton() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 flex flex-col">
      <MessageSkeleton />
      <MessageSkeleton isUser />
      <MessageSkeleton />
      <MessageSkeleton isUser />
    </div>
  );
}

export function DiscussionsSkeleton() {
  return (
    <div className="px-4 sm:px-6 py-6">
      <Skeleton className="w-48 mb-4" height={24} />
      <Skeleton className="w-full mb-5" height={40} rounded="xl" />
      <div className="flex flex-col gap-1">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex items-center gap-3 px-3 py-3 border-b border-(--border)">
            <Skeleton width={14} height={14} rounded="full" className="shrink-0" />
            <div className="flex-1 min-w-0">
              <Skeleton className="w-2/3 mb-1" height={14} />
              <Skeleton className="w-full" height={12} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProjectSkeleton() {
  return (
    <div className="px-4 sm:px-6 py-6">
      <div className="flex items-center justify-between mb-5">
        <Skeleton className="w-32" height={24} />
        <Skeleton className="w-24" height={32} rounded="lg" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="p-4 rounded-xl border border-(--border) bg-(--bg-elevated)">
            <div className="flex items-center gap-2 mb-2">
              <Skeleton width={16} height={16} rounded="md" className="shrink-0" />
              <Skeleton className="w-2/3" height={14} />
            </div>
            <Skeleton className="w-full mb-2" height={12} />
            <Skeleton className="w-1/3" height={10} />
          </div>
        ))}
      </div>
    </div>
  );
}
