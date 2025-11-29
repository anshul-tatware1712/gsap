import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  const text = useRef<HTMLHeadingElement>(null);
  const background = useRef<HTMLDivElement>(null);
  const text2 = useRef<HTMLHeadingElement>(null);
  const background2 = useRef<HTMLDivElement>(null);

  const isMobile = window.innerWidth < 768;
  useGSAP(() => {
    gsap.to(text.current, {
      x: () => {
        if (!text.current) return 0;
        return -(text.current.scrollWidth - window.innerWidth);
      },
      scrollTrigger: {
        trigger: background.current,
        start: "top top",
        end: "+=3000",
        scrub: 1,
        pin: true,
      },
      stagger: 1,
      opacity: 0.1,
    });

    gsap.to(text2.current, {
      x: () => {
        if (!text2.current) return 0;
        return -(text2.current.scrollWidth - window.innerWidth);
      },
      scrollTrigger: {
        trigger: background2.current,
        start: "top top",
        end: "+=3000",
        scrub: 1,
        pin: true,
      },
      stagger: 1,
      opacity: 0.1,
    });
  });

  const text3 = useRef<HTMLHeadingElement>(null);
  const background3 = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.to(text3.current, {
      x: () => {
        if (!text3.current) return 0;
        return -(text3.current.scrollWidth - window.innerWidth);
      },
      scrollTrigger: {
        trigger: background3.current,
        start: "top top",
        end: "+=3000",
        scrub: 1,
        pin: true,
      },
      stagger: 1,
      opacity: 0.1,
    });
  });

  return (
    <div>
      <div className="h-screen w-full bg-indigo-900"></div>
      <div
        className="h-screen w-full bg-black relative overflow-x-hidden"
        ref={background}
      >
        <h1
          className={`${
            isMobile ? "text-[200px]" : "text-[500px]"
          } text-white absolute bottom-2 font-normal`}
          ref={text}
        >
          Experience
        </h1>
      </div>
      <div
        className="h-screen w-full bg-black relative overflow-x-hidden "
        ref={background2}
      >
        <h1
          className={`${
            isMobile ? "text-[200px]" : "text-[500px]"
          } text-orange-500 absolute bottom-2 font-normal`}
          ref={text2}
        >
          Frontend.Development
        </h1>
      </div>
      <div
        className="h-screen w-full bg-black relative overflow-x-hidden"
        ref={background3}
      >
        <h1
          className={`${
            isMobile ? "text-[200px]" : "text-[500px]"
          } text-white absolute bottom-2 font-normal`}
          ref={text3}
        >
          Anshul.Tatware
        </h1>
      </div>
    </div>
  );
};

export default App;
