import { useEffect, useRef, useState } from "react";

function Reveal({ children, delay = 0 }) {

  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {

   const observer = new IntersectionObserver(
  ([entry]) => {

    if (entry.isIntersecting) {

      setVisible(true);

    } else {

      setVisible(false);
    }

  },
  {
    threshold: 0.15
  }
);

    if (ref.current) {

      observer.observe(ref.current);
    }

    return () => observer.disconnect();

  }, []);

  return (

    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? "translateY(0px) scale(1)"
          : "translateY(40px) scale(.96)",
        transition: `all 0.8s ease ${delay}s`
      }}
    >
      {children}
    </div>
  );
}

export default Reveal;