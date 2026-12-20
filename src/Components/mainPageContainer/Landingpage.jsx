import { useEffect, useRef, useState } from "react";
import "./LandingpageStyle.css";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from "gsap/ScrollTrigger"
import onwerOfSite from "../../assets/images/myPhoto.png";
import textAnimation from "../../helpers/TextAnimation.js";
import AnimatedButton from "../Buttons/Button.jsx";
import Illustration from "../Illustration/Illustration.jsx";
import svgs from "../../assets/logo/vecteezy_programmer-working-on-computer.svg";
import AdminBtn from "../Buttons/AdminBtn.jsx";
// import Resume from "../myResume/Resume.jsx";

gsap.registerPlugin(ScrollTrigger);

function Landingpage() {
    const headerBtns = useRef(null);
    // const animeRef = useRef(null);
    const [animation, setAnimation] = useState("");
    const [displayStyle, setDisplayStyle] = useState({ display: "none" });


    useGSAP(() => {
        const tl = gsap.timeline();
        const icons = headerBtns.current.querySelectorAll(".icons") || [];
        Array.from(icons).forEach((icon) => {
            tl.from(icon, {
                x: 50,
                opacity: 0
            })
        });

    }, []);
    useGSAP(() => {
        const icons = headerBtns.current.querySelectorAll(".icons") || [];
        gsap.to(icons, {
            y: 200,
            duration: 2,
            scrollTrigger: {
                trigger: ".secondSection",
                scroller: "body",
                start: "top 80%",
                end: "top: 50%",
                scrub: 1
            }
        })
    })


    useEffect(() => {
        textAnimation(["Coder", "FullStack Web Developer", "Software Engineer", "Mathematician"], setAnimation);
    }, []);

    

    return (
        <>
            <section id="landing-page-container">
                <Illustration displayStyle={displayStyle} setDisplayStyle={setDisplayStyle} svgs={svgs}/>
                {/* <Resume /> */}
                <div className="left-side-of-top-sec">
                <AdminBtn />
                    <div className="content-container">
                        <div className="my-self">
                            <p><b>Hi, I'm <span style={{color: "orangered"}}>N!tesh</span> Singh<span>.</span></b></p>
                            <p>A <span style={{ color: "royalblue" }}>passionate</span></p>
                            <p style={{ fontSize: "20px", height: "30px", color: "#707070" }}>{animation}</p>
                        </div>
                        <div className="about-container">
                            <p>
                                I'm a developer who loves building things that actually make life easier. I enjoy learning new tools, solving problems, and creating project that feel simple, useful, and fun to use.
                            </p>
                        </div>
                        <div className="btn-container">
                            <AnimatedButton label="My resume" />
                            <AnimatedButton label="About me" setDisplayStyle={setDisplayStyle}/>

                        </div>
                    </div>
                </div>
                <div className="right-side-of-top-sec">
                    <div className="circle">
                        <img src={onwerOfSite} alt="loaded" id="blue-greed" />
                    </div>
                    <div className="social-media-icons" ref={headerBtns} >
                        <div className="telegram icons"><i className="fa-solid fa-envelope" title="telegram"></i></div>
                        <div className="linkdin icons"><i className="fa-brands fa-linkedin" title="linked in"></i></div>
                        <div className="twiter icons"><i className="fa-brands fa-twitter" title="twitter"></i></div>
                        <div className="github icons"><i className="fa-brands fa-github" title="github"></i></div>
                        <div className="instagram icons"><i className="fa-brands fa-instagram" title="instagrem"></i></div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Landingpage;