import { useState, useRef, useEffect } from 'react';
import { LuCheck } from "react-icons/lu";

interface Props {
  onVerify: (isVerified: boolean) => void;
}

export default function CheckboxCaptcha({ onVerify }: Props) {
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [offsetX, setOffsetX] = useState(0);
  const [isVerified, setIsVerified] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const checkboxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !containerRef.current || !checkboxRef.current) return;

      const containerWidth = containerRef.current.offsetWidth;
      const checkboxWidth = checkboxRef.current.offsetWidth;
      const maxOffset = containerWidth - checkboxWidth;

      const newOffset = Math.min(
        Math.max(0, e.clientX - startX),
        maxOffset
      );

      setOffsetX(newOffset);

      if (newOffset >= maxOffset * 0.9) {
        setIsVerified(true);
        onVerify(true);
        setOffsetX(maxOffset);
        setIsDragging(false);
      }
    };

    const handleMouseUp = () => {
      if (isDragging && !isVerified) {
        setOffsetX(0);
      }
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, startX, isVerified, onVerify]);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!isVerified) {
      setIsDragging(true);
      setStartX(e.clientX - offsetX);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!isVerified) {
      setIsDragging(true);
      setStartX(e.touches[0].clientX - offsetX);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || !containerRef.current || !checkboxRef.current) return;

    const containerWidth = containerRef.current.offsetWidth;
    const checkboxWidth = checkboxRef.current.offsetWidth;
    const maxOffset = containerWidth - checkboxWidth;

    const newOffset = Math.min(
      Math.max(0, e.touches[0].clientX - startX),
      maxOffset
    );

    setOffsetX(newOffset);

    if (newOffset >= maxOffset * 0.9) {
      setIsVerified(true);
      onVerify(true);
      setOffsetX(maxOffset);
      setIsDragging(false);
    }
  };

  const handleTouchEnd = () => {
    if (isDragging && !isVerified) {
      setOffsetX(0);
    }
    setIsDragging(false);
  };

  return (
    <div className="w-full max-w-[192px] rounded-lg overflow-hidden">
      <div
        ref={containerRef}
        className="relative h-12 w-full bg-gray-100 dark:bg-gray-800 overflow-hidden select-none shadow-sm"
      >
        <div className="absolute inset-0 flex items-center justify-center text-sm text-gray-400 dark:text-gray-500 pointer-events-none">
          {isVerified ? 'Verified' : 'Slide to verify'}
        </div>

        <div
          ref={checkboxRef}
          className={`absolute top-0 left-0 h-full w-12 cursor-grab active:cursor-grabbing transition-colors rounded-sm ${
            isVerified ? 'bg-[#40E0D0]' : 'bg-white dark:bg-gray-700'
          } shadow-md`}
          style={{
            transform: `translateX(${offsetX}px)`,
            transition: isDragging ? 'none' : 'transform 0.2s ease-out'
          }}
          onMouseDown={handleMouseDown}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="h-full w-full flex items-center justify-center text-gray-400">
            {isVerified ? (
              <LuCheck className="h-5 w-5 text-white" />
            ) : (
              <div className="w-5 h-5 border-2 border-[#40E0D0] dark:border-[#40E0D0] rounded-sm" />
            )}
          </div>
        </div>

        {isVerified && (
          <div
            className="absolute inset-0 bg-[#40E0D0]/10"
            style={{ width: `${offsetX + 48}px` }}
          />
        )}
      </div>
    </div>
  );
}