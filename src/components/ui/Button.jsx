import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyles = "px-6 py-2.5 rounded-full font-medium transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variants = {
    primary: "bg-brand-primary text-white hover:bg-teal-700 shadow-lg hover:shadow-brand-primary/30 focus:ring-brand-primary",
    secondary: "bg-brand-secondary text-brand-primary hover:bg-teal-100 focus:ring-brand-secondary",
    outline: "border-2 border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white focus:ring-brand-primary",
    "outline-white": "border-2 border-white text-white hover:bg-white hover:text-brand-primary focus:ring-white",
    ghost: "text-gray-600 hover:text-brand-primary hover:bg-gray-50",
    accent: "bg-brand-accent text-white hover:bg-amber-600 shadow-lg hover:shadow-brand-accent/30 focus:ring-brand-accent",
    white: "bg-white text-brand-primary hover:bg-gray-100 shadow-lg hover:shadow-gray-200 focus:ring-white"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
