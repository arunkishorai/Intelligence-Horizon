import React from 'react';

export const AnimatedHeading = ({ text }: { text: string }) => {
  return (
    <h1 className="text-6xl md:text-[8rem] font-display font-bold leading-[0.85] tracking-tighter mb-8">
      {text}
    </h1>
  );
};
