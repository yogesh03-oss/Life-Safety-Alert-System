import React from "react";
import "./contact.css";
import { assets } from "../assets/assets";



const Contact = () => {

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "72a5f931-95e4-4559-86d0-0bf4d5cc938f");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: json
    }).then((res) => res.json());

    if (res.success) {
      alert(res.message);
    }
  };


  return (
    <div id='contact' className="contact">
      <div className="contact-title">
        <h1>Get in touch</h1>
        <img src={assets.pattern} alt="" />
      </div>

      <div className="contact-section">
        <div className="contact-left">
          <h1>Let's talk</h1>
          <p>
            I'm currently avaliable to talk on new projects, So feel free to
            send me a message about anything that you want me to work on. You
            can contact anytime.
          </p>
          <div className="contact-details">
            <div className="contact-detail">
                <img src={assets.mail_icon} alt="" /><p>yogesh030204@gmail.com</p>
            </div>
            <div className="contact-detail">
                <img src={assets.call_icon} alt="" /><p>+91 84889200481</p>
            </div>
            <div className="contact-detail">
                 <img src={assets.location} alt="" /><p>84,sundharar street,M.T puthur,Panruti(607101),Cuddalore.</p>
            </div>
          </div>
        </div>
        <form onSubmit={onSubmit} className="contact-right">
            <label htmlFor="">Hospitel Name</label>
            <input type="text" placeholder="Enter Hospitel Name" name="name"/>
            <label htmlFor="">Your Email</label>
            <input type="text" placeholder="Enter Your Email"/>
            <label htmlFor="">Write Your message here</label>
            <textarea name="message" id="8" placeholder="Enter your message"></textarea>
            <button type="submit" className="contact-submit">Submit Now</button>
        </form>
      </div>
    </div>
  )
}

export default Contact;
