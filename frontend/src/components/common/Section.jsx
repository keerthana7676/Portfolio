import React from 'react';

const Section = ({ 
  id, 
  className = "", 
  children, 
  containerClassName = "",
  background = "default" 
}) => {
  const backgroundClasses = {
    default: "bg-background",
    secondary: "bg-backgroundSecondary",
    glass: "bg-glass backdrop-blur-sm"
  };

  return (
    <section 
      id={id} 
      className={`py-20 px-4 ${backgroundClasses[background]} ${className}`}
    >
      <div className={`max-w-7xl mx-auto ${containerClassName}`}>
        {children}
      </div>
    </section>
  );
};

export default Section;