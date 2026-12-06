import "./thirdpage.css";
import svgs from "../../assets/logo/vecteezy_programmer-working-on-computer.svg";
import { useEffect } from "react";

export function ThirdPage() {

    const mainURL = "http://127.0.0.1:3000";
    const userId = "123";
    async function sendMessage(e) {
        e.preventDefault();

        const formData = new FormData(e.target)
        // const response = await fetch(`${mainURL}/signup/${userId}`, {
        //     method: "POST",
        //     body: formData
        // })
        // const data = await response.json();
        // console.log(`${data} Ln:18 ThirdPage.jsx`)
    }

    return (
        <>
            <section className="third-page" id="contactMe">
                <div className="contact-img-container">
                    <img src={svgs} alt="loaded" className="svg-vector" />

                </div>
                <section className="formContainer">
                    <form className="forms" autoComplete="off" onSubmit={sendMessage}>
                        <div className="name-cont">
                            <label htmlFor="user_name"><span><i className="fa-solid fa-id-card-clip"></i></span>Name</label>
                            <input type="text" id="user_name" name="name" placeholder="Name" readOnly value={"Nitesh"} />
                        </div>

                        <div className="mail-cont">
                            <label htmlFor="my-email">@ Email</label>
                            <input type="email" autoComplete="off" name="email" id="my-email" placeholder="e-mail" readOnly value={"nitesh@gmailcom"} />
                        </div>

                        <div className="msg">
                            <label htmlFor="userMessage"><i className="fa-solid fa-envelope"></i>Message</label>
                            {/* <input type="text" id="msg" /> */}
                            <textarea name="message" id="userMessage" readOnly value={"hello testing"}></textarea>
                        </div>

                        <div className="btn-container">
                            <button className="btn"><i className="fa-solid fa-paper-plane"></i>Send message</button>
                        </div>

                    </form>
                </section>
            </section>
        </>
    )
}