import React from 'react';

const Card = ({ 
  children, 
  className = "", 
  hover = true, 
  glass = false,
  padding = "p-6"
}) => {
  const baseClasses = "rounded-2xl border transition-all duration-300";
  const hoverClasses = hover ? "hover:transform hover:-translate-y-1 hover:shadow-2xl hover:border-primary/30" : "";
  const glassClasses = glass 
    ? "bg-glass backdrop-blur-md border-white/10" 
    : "bg-backgroundSecondary border-border";
  
  return (
    <div className={`${baseClasses} ${glassClasses} ${hoverClasses} ${padding} ${className}`}>
      {children}
    </div>
  );
};

export default Card;