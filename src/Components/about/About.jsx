import AnimatedButton from "../Buttons/Button";
import myPhoto from "../../assets/images/image-4.png"
import "./about.css";
export default function About() {
    return (
        <section className="info-container">
            <div className="heading first-floor">
                <h1>About <span style={{ color: "royalblue" }}>Me</span></h1>
            </div>

            <div className="img-container second-floor">
                <img className="scnd-page-img" src={myPhoto} alt="loaded" />
            </div>

            <div className="text-container third-floor">
                <div>
                    <p>Frontend Developer</p>
                </div>
                <div>
                    <p>My name is Nitesh Kumar And I am from Bihar(Patna) India!</p>
                </div>
                <div>
                    <p> And i have been completed my 12th class From CBSC Board Vivek Vihar Delhi, On 2023,</p>
                </div>
                <div>
                    <p>And then i didn't do any professional education.</p>
                </div>
                <div>And now i'm Work as frontend developer freelancer</div>
            </div>

            <div className="btn-container fourth-floor">
                <AnimatedButton label="My resume"/>
            </div>
          
        </section>

    )
};
