import React, { useState } from "react";
import "./illustrationStyle.css";
import svgs from "../../assets/logo/vecteezy_programmer-working-on-computer.svg";

const technologies = [
    "javascript",
    "react.js",
    "redux",
    "node.js",
    "express.js",
    "mongoDB",
    "mongoose",
    "cloudinary",
    "ejs",
    "html",
    "css",
    "sass",
    "bootstrap",
    "tailwind",
    "git",
    "github",
    "aws",
    "terminal",
    "adobeXD",
    "figma",
];

const Illustration = ({displayStyle, setDisplayStyle}) => {

    return (
        <section className="about" style={displayStyle}>
            {/* <div className="cross-icon">
                <i className="fa-solid fa-xmark close-icon" 
                onClick={() => setDisplayStyle(prev => ({...prev, display: prev.display == "none" ? "block": "none"}))}
                ></i>
            </div> */}
            <div className="about-container">

                {/* LEFT SIDE */}
                <div className="about-left">
                    <h2 onClick={() => setDisplayStyle(prev => ({...prev, display: prev.display == "none" ? "block": "none"}))}>ABOUT ME</h2>

                    <p>
                        I help business owners and busy web developers to design & develop
                        creative websites that fits their vision and attracts the visitors
                        to stay forever. Technologies and tools that I use to create such
                        awesome websites.
                    </p>

                    {/* Tech Tags */}
                    <div className="tech-tags">
                        {technologies.map((tech, index) => (
                            <span key={index} className="tech-box">
                                #{tech}
                            </span>
                        ))}
                    </div>

                    {/* MERN STACK */}
                    <div className="mern-section">
                        <h3>MERN STACK</h3>

                        <div className="mern-icons">

                            <div className="mern-item">
                                <i className="fa-solid fa-database mern-icon mongo"></i>
                                <span className="mern-letter">M</span>
                                <span className="mern-name">MongoDB</span>
                            </div>

                            <div className="mern-item">
                                <i className="fa-solid fa-server mern-icon express"></i>
                                <span className="mern-letter">E</span>
                                <span className="mern-name">Express.js</span>
                            </div>

                            <div className="mern-item">
                                <i className="fa-brands fa-react mern-icon react"></i>
                                <span className="mern-letter">R</span>
                                <span className="mern-name">React.js</span>
                            </div>

                            <div className="mern-item">
                                <i className="fa-brands fa-node-js mern-icon node"></i>
                                <span className="mern-letter">N</span>
                                <span className="mern-name">Node.js</span>
                            </div>

                        </div>
                    </div>
                </div>

                {/* RIGHT SIDE IMAGE */}
                <div className="about-right">
                    {/* <img src="/your-big-image.jpg" alt="About" /> */}
                    <img
                    src={svgs}
                        className="mern-icon-img"
                        />
                        {/* src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" */}
                    {/* <svgs /> */}
                </div>

            </div>
        </section>
    );
};

export default Illustration;