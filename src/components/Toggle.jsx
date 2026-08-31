import React from 'react';

export default function Toggle({ isLong, setIsLong }) {
  return (
    <div className="flex items-center gap-4 text-xs font-mono border-b border-zinc-800 pb-2">
      <button
        onClick={() => setIsLong(false)}
        className={`relative pb-1 transition-colors ${
          !isLong ? 'text-white font-medium' : 'text-zinc-500 hover:text-zinc-300'
        }`}
      >
        Default
        {!isLong && (
          <span className="absolute bottom-[-9px] left-0 w-full h-[1px] bg-zinc-200" />
        )}
      </button>

      <button
        onClick={() => setIsLong(true)}
        className={`relative pb-1 transition-colors ${
          isLong ? 'text-white font-medium' : 'text-zinc-500 hover:text-zinc-300'
        }`}
      >
        Long
        {isLong && (
          <span className="absolute bottom-[-9px] left-0 w-full h-[1px] bg-zinc-200" />
        )}
      </button>
    </div>
  );
}