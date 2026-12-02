import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export function useFadeIn() {
    
    const ref = useRef(null);
    console.log(ref.current)
    gsap.to(ref.current, {
        scale: -.5,
        y: -50,
        duration: 2,
        scrollTrigger: {
            trigger: ref.current,
            scroller: "body",
            start: "top 80%",
            end: "top: 50%",
            markers: true,
            scrub: 1
        }
    });
    return ref;
}