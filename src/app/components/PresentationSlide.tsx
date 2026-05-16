import { ReactNode } from 'react';

interface PresentationSlideProps {
  children: ReactNode;
  background?: string;
  className?: string;
}

export function PresentationSlide({ children, background, className = '' }: PresentationSlideProps) {
  return (
    <div
      className={`min-h-screen w-full flex flex-col relative ${className}`}
      style={background ? {
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${background})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      } : {}}
    >
      {children}
    </div>
  );
}
