import "./secondPage.css";
import javaScript from "../../assets/logo/js.png";
import css from "../../assets/logo/css.png";
import html from "../../assets/logo/html5.png";
import nodejs from "../../assets/logo/nodejs (1).png";
import reactjs from "../../assets/logo/reactjslogo.png";
import rust from "../../assets/logo/rust-svgrepo-com.svg";
import mdb from "../../assets/logo/mongodb.svg";
import { useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger"
import gsap from 'gsap'
import { useGSAP } from "@gsap/react";
import TransparentCard from "../card/Cards.jsx";
gsap.registerPlugin(ScrollTrigger);

export default function Second() {
    const techContainerRefrence = useRef(null);


    useGSAP(() => {
        gsap.from(techContainerRefrence.current, {
            scale: .5,
            y: "-10vh",
            duration: 5,
            scrollTrigger: {
                trigger: techContainerRefrence.current,
                scroller: "body",
                start: "top 70%",
                end: "top: 30%",
                scrub: 1
            }
        })
    }, [])

    return (
        <section className="second-page" >
            <div className="techContainer" ref={techContainerRefrence}>
                <div style={{
                    textAlign: "center",
                    marginBottom: "20px"
                }}>
                    <p>Technologies i work with</p>
                    <h2 className="mirror-text">My Tech Stack</h2>
                </div>
                <div className="technologies">

                    <TransparentCard
                        image={html}
                        name="HTML"
                        percentage={80}
                    />
                    <TransparentCard
                        image={css}
                        name="CSS"
                        percentage={80}
                    />
                    <TransparentCard
                        image={javaScript}
                        name="JAVASCRIPT"
                        percentage={75}
                    />
                    <TransparentCard
                        image={nodejs}
                        name="NODEJS"
                        percentage={100}
                    />
                    <TransparentCard
                        image={rust}
                        name="  RUST"
                        percentage={100}
                    />
                    <TransparentCard
                        image={mdb}
                        name="  MONGODB"
                        percentage={100}
                    />
                    <TransparentCard
                        image={reactjs}
                        name="REACTJS"
                        percentage={100}
                    />

                </div>
            </div>
            <div className="clientViewContainer">

            </div>

        </section>
    )
}