import { useEffect, useRef } from "react";
import { gsap } from "gsap";

function Skill() {
  const skillRef = useRef(null);

  useEffect(() => {
    // Animasi fade + slide-up
    gsap.fromTo(
      skillRef.current,
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );
  }, []);

  return (
    <div
      ref={skillRef}
      className="section-content flex flex-col items-center justify-center 
                 min-h-screen px-8 py-20 mt-16 text-center space-y-10"
    >
      {/* 🔥 Judul Section */}
      <h1
        className="text-5xl md:text-6xl font-extrabold mb-6 
                   bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 
                   bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(255,215,0,0.4)]"
      >
        Skills
      </h1>

      {/* 📝 Deskripsi */}
      <p
        className="max-w-3xl text-lg leading-relaxed 
                   font-bold tracking-wide text-black 
                   border-l-4 border-yellow-400/70 pl-4 mb-10
                   hover:scale-[1.02] transition-transform duration-500 ease-out"
      >
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent sit
        amet eros ut ipsum porttitor porta. Sed laoreet est in facilisis
        pulvinar. Duis eget felis sit amet urna imperdiet luctus sed nec lorem.
        Vestibulum pharetra, purus a imperdiet tincidunt, nunc lorem venenatis
        ex, sed blandit arcu mi et turpis. Integer id commodo lectus. Aenean
        tincidunt sem sit amet urna facilisis, nec sagittis augue sagittis.
        Donec nec efficitur orci. Aenean convallis gravida erat, ac molestie
        metus sodales ac. Nunc dapibus accumsan tortor, at malesuada nibh
        malesuada ut. Nullam a lacus eros. Phasellus fermentum justo nec odio
        eleifend, ut gravida magna eleifend.
      </p>

      {/* 🎨 Gallery Skill Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl w-full">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="bg-white/10 backdrop-blur-md border border-yellow-300/20 
                       shadow-lg rounded-2xl p-6 
                       transition-transform duration-500 
                       hover:scale-105 hover:shadow-[0_0_25px_rgba(255,215,0,0.3)]
                       hover:border-yellow-400/50 transform-gpu"
          >
            <h2
              className="text-2xl font-extrabold text-yellow-400 mb-3 
                         drop-shadow-[0_0_8px_rgba(255,215,0,0.3)]"
            >
              Skill {i}
            </h2>
            <p className="text-black font-semibold leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer
              at arcu orci. In tristique erat at metus pharetra, a congue ex
              vulputate. Sed dignissim, enim nec tincidunt suscipit, metus orci
              sagittis ante, a tincidunt erat libero non erat. Vivamus sed
              blandit purus, nec interdum felis. Duis in felis tincidunt,
              convallis lacus vel, pulvinar tortor.
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skill;
