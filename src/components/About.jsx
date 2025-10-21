import { useEffect, useRef } from "react";
import { gsap } from "gsap";

function About() {
  const aboutRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      aboutRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );
  }, []);

  return (
    <div
      ref={aboutRef}
      className="section-content flex flex-col items-center justify-center min-h-screen px-8 text-center"
    >
      <h1
        className="text-5xl md:text-6xl font-extrabold mb-6 
                   bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 
                   bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(255,215,0,0.4)]"
      >
        About Me
      </h1>

      <p
        className="max-w-3xl text-lg leading-relaxed 
                   font-bold tracking-wide 
                   border-l-4 border-yellow-400/70 pl-4 
                   text-black 
                   hover:scale-[1.02] transition-transform duration-500 ease-out"
      >
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nec ipsum
        vitae libero elementum faucibus. Cras ac ligula ut felis laoreet
        tincidunt sit amet in justo. Aliquam erat volutpat. In a facilisis
        sapien. Suspendisse potenti. Donec tristique, nisl nec elementum
        tristique, sapien tortor fringilla nulla, nec posuere justo odio ac
        nulla. Integer et dictum nibh. Sed at urna ut sapien interdum posuere
        sed id lorem.
      </p>
    </div>
  );
}

export default About;
