// Här importerar vi React och useState hook för att hantera formulärdata och styling för kontakt sidan.
import { useState } from "react";
import "./Contact.css";


// Formuläret för kontakt sidan. 
function Contact() {
 const [name, setName] = useState("");
 const [email, setEmail] = useState("");
 const [message, setMessage] = useState("");
 const [submitted, setSubmitted] = useState(false);


 const handleSubmit = (e) => {
   e.preventDefault();


   // Här kan du senare koppla backend / EmailJS
   console.log({ name, email, message });
   // Skicka meddelandet till backend via e-posttjänst här
   setSubmitted(true);
   setName("");
   setEmail("");
   setMessage("");
 };
 // Här definierar vi renderingen av kontaktformuläret och visar ett tackmeddelande när formuläret har skickats.
 return (
   <div className="container contact-page">
     <div className="contact-card">
     <h1>Contact Us✏️</h1>
    
     {submitted && <p>Thanks! Your message has been sent 🙌</p>}


     <form onSubmit={handleSubmit} className="contact-form">
       <input
         type="text"
         placeholder="Namn"
         value={name}
         onChange={(e) => setName(e.target.value)}
         required
       />


       <input
         type="email"
         placeholder="E-post"
         value={email}
         onChange={(e) => setEmail(e.target.value)}
         required
       />


       <textarea
         placeholder="Meddelande"
         value={message}
         onChange={(e) => setMessage(e.target.value)}
         required
       />


       <button type="submit">Send</button>
     </form>
   </div>
   </div>
 );
}


export default Contact;