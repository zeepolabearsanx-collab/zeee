import { useEffect, useRef } from "react";
import { gsap } from "gsap";

function Faq() {
  const faqRef = useRef(null);

  useEffect(() => {
    // Animasi GSAP saat muncul
    gsap.fromTo(
      faqRef.current,
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
    );
  }, []);

  return (
    <div
      ref={faqRef}
      className="section-content flex flex-col items-center justify-center min-h-screen px-8 py-24 mt-28 text-center space-y-10"
    >
      {/* 💬 Judul Section */}
      <h1
        className="text-5xl md:text-6xl font-extrabold mb-6 
                   bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 
                   bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(255,215,0,0.4)]"
      >
        FAQ
      </h1>

      {/* ❓ Konten FAQ */}
      <p
        className="max-w-3xl text-lg leading-relaxed 
                   font-bold tracking-wide text-black 
                   border-l-4 border-yellow-400/70 pl-4 mb-10
                   hover:scale-[1.02] transition-transform duration-500 ease-out"
      >
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris ac
        bibendum lectus. Cras ac nulla a elit tincidunt commodo. Nullam
        fringilla, justo sed aliquet pharetra, tortor enim convallis lorem, nec
        varius nulla orci ac sapien. Proin a varius nisl. Suspendisse et
        imperdiet eros. Integer congue vel risus eget posuere. Morbi eget
        blandit felis. Etiam sagittis, risus a tincidunt sodales, orci nisi
        elementum enim, eget varius lorem ligula vitae mi.
      </p>

      {/* 🗂 FAQ Cards */}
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
              Question {i}
            </h2>
            <p className="text-black font-semibold leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
              bibendum, augue nec porttitor pulvinar, augue tortor egestas
              sapien, eget cursus risus augue id nulla. Integer iaculis nunc
              vitae commodo suscipit.
            </p>
          </div>
        ))}
      </div>

      {/* 💎 Forum Testimoni Section */}
      <div className="mt-24 w-full max-w-5xl">
        <h2
          className="text-4xl font-extrabold text-yellow-400 text-center mb-10
                     drop-shadow-[0_0_8px_rgba(255,215,0,0.3)]"
        >
          Forum Testimoni
        </h2>

        {/* 🗣️ Kartu Testimoni */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-white/10 backdrop-blur-md border border-yellow-300/20 
                         shadow-lg rounded-2xl p-6 
                         hover:scale-105 hover:shadow-[0_0_25px_rgba(255,215,0,0.3)]
                         transition-transform duration-500 text-left"
            >
              <h3 className="text-yellow-400 font-bold text-xl mb-2">
                User {i}
              </h3>
              <p className="text-black font-semibold leading-relaxed">
                “Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis
                at neque euismod, aliquet orci ac, ullamcorper turpis. Proin
                feugiat, magna sit amet consequat tincidunt, lacus leo volutpat
                nulla, sed viverra elit erat sit amet nulla.”
              </p>
              <p className="text-yellow-500 font-semibold mt-3 text-sm">
                ⭐⭐⭐⭐⭐
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Faq;
