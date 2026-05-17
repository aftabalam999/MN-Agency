import { useEffect, useRef, useState } from 'react';

const FadeIn = ({ children, delay = 0, direction = "up", className = "", fullWidth = false }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Optional: Stop observing once it's visible
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    const currentRef = domRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  let transformClass = '';
  switch (direction) {
    case 'up': transformClass = 'translate-y-10'; break;
    case 'down': transformClass = '-translate-y-10'; break;
    case 'left': transformClass = 'translate-x-10'; break;
    case 'right': transformClass = '-translate-x-10'; break;
    case 'none': transformClass = ''; break;
    default: transformClass = 'translate-y-10'; break;
  }

  return (
    <div
      ref={domRef}
      className={`transition-all duration-700 ease-out ${fullWidth ? 'w-full' : ''} ${className} ${isVisible ? 'opacity-100 translate-y-0 translate-x-0' : `opacity-0 ${transformClass}`
        }`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
};

export default FadeIn;
