import { useEffect, useRef } from "react";
import { gsap } from "gsap";

function Contact() {
  const contactRef = useRef(null);

  useEffect(() => {
    // Animasi smooth pas section tampil
    gsap.fromTo(
      contactRef.current,
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }
    );
  }, []);

  return (
    <div
      ref={contactRef}
      className="section-content flex flex-col items-center justify-center min-h-screen px-8 py-24 mt-28 text-center space-y-10"
    >
      {/* ✉️ Title */}
      <h1
        className="text-5xl md:text-6xl font-extrabold mb-6 
                   bg-gradient-to-r from-yellow-300 via-yellow-400 to-yellow-500 
                   bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(255,215,0,0.4)]"
      >
        Contact Me
      </h1>

      {/* 🧾 Deskripsi */}
      <p
        className="max-w-3xl text-lg leading-relaxed 
                   font-bold tracking-wide text-black 
                   border-l-4 border-yellow-400/70 pl-4 mb-10
                   hover:scale-[1.02] transition-transform duration-500 ease-out"
      >
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis id
        ullamcorper nibh, eget consectetur mauris. Aenean ultricies leo eget
        risus dapibus, nec dignissim mi fermentum. Suspendisse vitae ante
        porttitor, suscipit elit vel, tincidunt arcu. Integer vel eros sit amet
        ipsum efficitur ultrices ac ut leo.
      </p>

      {/* 📬 Contact Form Dummy */}
      <div
        className="bg-white/10 backdrop-blur-md border border-yellow-300/20 
                   shadow-lg rounded-2xl p-8 w-full max-w-xl text-left
                   hover:shadow-[0_0_25px_rgba(255,215,0,0.3)] 
                   transition-all duration-500"
      >
        <h2
          className="text-3xl font-extrabold text-yellow-400 mb-6 
                     drop-shadow-[0_0_8px_rgba(255,215,0,0.3)]"
        >
          Get In Touch
        </h2>

        <form className="flex flex-col space-y-5">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded-xl border border-yellow-400/40 
                       bg-white/20 text-black font-semibold placeholder-gray-700
                       focus:outline-none focus:ring-2 focus:ring-yellow-400/60 
                       transition-all duration-300"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded-xl border border-yellow-400/40 
                       bg-white/20 text-black font-semibold placeholder-gray-700
                       focus:outline-none focus:ring-2 focus:ring-yellow-400/60 
                       transition-all duration-300"
          />
          <textarea
            placeholder="Your Message"
            rows="5"
            className="w-full p-3 rounded-xl border border-yellow-400/40 
                       bg-white/20 text-black font-semibold placeholder-gray-700
                       focus:outline-none focus:ring-2 focus:ring-yellow-400/60 
                       transition-all duration-300 resize-none"
          ></textarea>

          <button
            type="submit"
            className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 
                       text-black font-extrabold py-3 rounded-xl mt-4
                       hover:scale-105 hover:shadow-[0_0_20px_rgba(255,215,0,0.4)] 
                       transition-all duration-300"
          >
            Send Message
          </button>
        </form>
      </div>

      {/* 💎 Contact Cards - Dummy info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl w-full mt-16">
        {[
          { title: "Email", content: "lorem.ipsum@example.com" },
          { title: "Phone", content: "+62 812 3456 7890" },
          { title: "Location", content: "Jakarta, Indonesia" },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-white/10 backdrop-blur-md border border-yellow-300/20 
                       shadow-lg rounded-2xl p-6 
                       hover:scale-105 hover:shadow-[0_0_25px_rgba(255,215,0,0.3)]
                       transition-transform duration-500 text-left"
          >
            <h3 className="text-2xl font-extrabold text-yellow-400 mb-2">
              {item.title}
            </h3>
            <p className="text-black font-semibold">{item.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Contact;
