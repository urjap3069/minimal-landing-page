import { useState } from "react";
import "../styles/contact.scss";

function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form);
    alert("Message sent!");
  };

  return (
    <section className="contact">

      <h2>Contact Us</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <textarea
          name="message"
          placeholder="Message"
          onChange={handleChange}
        />

        <button type="submit">Send</button>
      </form>

    </section>
  );
}

export default Contact;