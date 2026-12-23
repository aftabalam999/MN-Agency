const variants = {
  primary: 'bg-gradient-to-r from-mnviolet via-mnpink to-mnorange text-white hover:opacity-95',
  outline: 'border-2 border-mnline bg-white text-text-primary hover:border-mnviolet',
  soft: 'bg-mnblush text-mnpink hover:bg-[#ffd0e6]',
  danger: 'bg-red-50 text-red-600 hover:bg-red-100',
};

const Button = ({ children, variant = 'primary', className = '', type = 'button', ...props }) => (
  <button
    type={type}
    className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 font-bold transition disabled:opacity-50 ${variants[variant] || variants.primary} ${className}`}
    {...props}
  >
    {children}
  </button>
);

export default Button;
