import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import * as THREE from "three";

function Education() {
  const eduRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    // GSAP Fade In Anim
    gsap.fromTo(
      eduRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );

    // 🎨 Efek 3D hover manual (tanpa canvas)
    const card = cardRef.current;
    const handleMouseMove = (e) => {
      const { width, height, left, top } = card.getBoundingClientRect();
      const x = e.clientX - left;
      const y = e.clientY - top;
      const rotateX = ((y - height / 2) / height) * 10;
      const rotateY = ((x - width / 2) / width) * -10;
      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    };

    const handleMouseLeave = () => {
      card.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
    };

    card.addEventListener("mousemove", handleMouseMove);
    card.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      card.removeEventListener("mousemove", handleMouseMove);
      card.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={eduRef}
      className="section-content flex flex-col items-center justify-center min-h-screen 
                 px-8 text-center py-24 mt-20 space-y-10"
    >
      <h1
        className="text-5xl md:text-6xl font-extrabold mb-6 
                   bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 
                   bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(255,215,0,0.4)]"
      >
        Education
      </h1>

      <p
        className="max-w-3xl text-lg leading-relaxed 
                   font-bold tracking-wide text-black 
                   border-l-4 border-yellow-400/70 pl-4 mb-10
                   hover:scale-[1.02] transition-transform duration-500 ease-out"
      >
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur
        malesuada luctus lorem nec commodo. Nulla facilisi. Integer sagittis
        dapibus tellus, sed ultricies elit laoreet nec. Vestibulum non
        pellentesque nisl. Praesent suscipit tortor ut quam bibendum, nec
        iaculis sapien mattis. Sed facilisis nulla a tortor cursus, sed feugiat
        eros dignissim. Cras id quam id lacus eleifend fermentum.
      </p>

      {/* 🎓 3D Card */}
      <div
        ref={cardRef}
        className="bg-white/10 backdrop-blur-md border border-yellow-300/20 
                   shadow-xl rounded-2xl p-6 max-w-xl w-full text-left
                   transition-transform duration-300 
                   hover:shadow-[0_0_25px_rgba(255,215,0,0.3)]
                   transform-gpu"
        style={{ perspective: "1000px" }}
      >
        <h2
          className="text-2xl font-extrabold text-yellow-400 mb-3 
                     drop-shadow-[0_0_8px_rgba(255,215,0,0.3)]"
        >
          My School Journey
        </h2>
        <p className="text-black font-semibold leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. In sed arcu
          nec eros pulvinar suscipit. Nullam non magna id magna posuere
          volutpat. Proin id lorem dignissim, ultrices lacus quis, congue justo.
          Sed ultricies eros non enim dictum suscipit. Aenean vel ligula ut
          sapien hendrerit ultrices sit amet in urna. Mauris in magna commodo,
          aliquet libero non, sodales massa. Curabitur eget ipsum in massa
          viverra suscipit non quis arcu. Sed convallis lorem at ligula porta,
          id tincidunt odio bibendum. Duis nec est sed nunc bibendum aliquet.
          Vestibulum vitae tristique magna, ac porta justo. Integer sit amet
          neque eget lorem sagittis tempor id at nisi. Donec ut velit et mi
          malesuada accumsan. Aenean fermentum, risus id sagittis laoreet, augue
          urna imperdiet libero, ac posuere nulla mi eget risus.
        </p>
      </div>
    </div>
  );
}

export default Education;
