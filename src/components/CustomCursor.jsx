import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const ref = useRef(null);

  useEffect(() => {
    const cursor = ref.current;
    const move = (event) => {
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
    };
    const over = (event) => {
      if (event.target.closest('a, button, input, textarea, select')) {
        cursor.classList.add('cursor-hover');
      } else {
        cursor.classList.remove('cursor-hover');
      }
    };

    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', over);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', over);
    };
  }, []);

  return <div ref={ref} className="custom-cursor" aria-hidden="true" />;
}
