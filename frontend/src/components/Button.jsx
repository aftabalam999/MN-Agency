const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyles = "inline-flex items-center justify-center rounded-xl px-8 py-3 font-medium transition-all duration-300 ease-in-out hover:-translate-y-1 active:translate-y-0";
  
  const variants = {
    primary: "bg-primary text-white hover:opacity-90 hover:shadow-card active:shadow-none",
    outline: "bg-transparent text-primary border-2 border-primary hover:bg-primary/5 hover:shadow-card active:shadow-none"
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
