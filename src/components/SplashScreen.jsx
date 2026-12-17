import { useEffect, useRef } from "react";
import gsap from "gsap";

function SplashScreen({ onComplete }) {
  const logoRef = useRef(null);
  const splashRef = useRef(null);

  useEffect(() => {
    const timeline = gsap.timeline();

    // Logo appears
    timeline.fromTo(
      logoRef.current,
      {
        opacity: 0,
        scale: 0.8,
      },
      {
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: "power3.out",
      }
    );

    // Small pause
    timeline.to({}, { duration: 0.7 });

    // Splash disappears
    timeline.to(splashRef.current, {
      opacity: 0,
      scale: 1.03,
      duration: 0.6,
      ease: "power2.inOut",
      onComplete,
    });

    return () => {
      timeline.kill();
    };
  }, [onComplete]);

  return (
    <div className="splash-screen" ref={splashRef}>
      <div className="splash-logo" ref={logoRef}>
        <h1>
          Aero<span>LYRA</span>
        </h1>

        <p>SEE • MAP • MODEL • TRANSFORM</p>
      </div>
    </div>
  );
}

export default SplashScreen;