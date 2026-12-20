import "./ClientSlideStyle.css";
import "./ReflexEffect.css";
import mahi from "../../assets/logo/mahi.png";
import gojo from "../../assets/logo/jujutsu_kaisen.jpg";
import nana from "../../assets/logo/nana.jpg";
import nani from "../../assets/logo/nani.jpg";
import { useEffect, useState } from "react";
import { useRef } from "react";

export default function ClientSlide() {
    const [position, setPosition] = useState(0);
    let slideImageRef = useRef([])
    const imageArray = [gojo, nani, mahi, nana];
    useEffect(() => {
        slideImageRef.current.forEach((image, index) => {
            image.style.left = `${index * 100}%`
        })
    }, [])

    useEffect(() => {
        slideImageRef.current.forEach((elem) => {
            elem.style.transform = `translateX(${position * 100}%)`;
        })
    }, [position])

    const goPrevious = () => {
        if (position === 0) return;
        setPosition(prev => prev + 1)
    }
    const goNext = () => {
        if (position <= -(imageArray.length - 1)) return setPosition(0);
        setPosition((prev) => prev - 1);
    }
    return (
        <section id="clientSlider">
            {/* <div style={{ height: "80px", width: "40%", border: "2px solid #0f172a", margin: "30px", borderRadius: "10px", alignContent: "center", textAlign: "center" }}>
                <h1><span style={{color: "orangered"}}>What my clients are saying?</span></h1>
            </div> */}
            <div className="testimonial-header">
                <h1 className="mirror-text">
                    <span>What my clients are saying?</span>
                </h1>
            </div>

            <div className="parentImgContainer">
                {imageArray.map((item, index) => {
                    return <img
                        src={item}
                        alt="loaded"
                        key={index}
                        ref={el => slideImageRef.current[index] = el}
                    />
                })}
                <div className="btnContainer">
                    <button className="btns left" title="goNext" onClick={() => goNext()}>←</button>
                    <button className="btns right" title="goPrevious" onClick={() => goPrevious()}>→</button>
                </div>
            </div>
        </section>
    )
}