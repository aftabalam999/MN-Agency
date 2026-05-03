const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyles = "inline-flex items-center justify-center rounded-full px-8 py-3.5 font-bold transition-all duration-300 ease-in-out active:scale-95";
  
  const variants = {
    primary: "bg-primary text-white hover:opacity-90 hover:shadow-lg",
    outline: "bg-transparent text-primary border-2 border-primary hover:bg-primary hover:text-white"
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
