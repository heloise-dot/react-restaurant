import React from 'react'
import PizzaLeft from "../assets/pizzaLeft.jpg"
import "../styles/Contact.css"

function Contact() {
  return (
    <div className='contact'>
      <div className="leftSide" 
      style={{ backgroundImage: `url(${PizzaLeft})`}}></div>

      <div className="rightSide">
        
         <h1>Contact Us</h1>

        <form id="contact-form" method="POST">
          <label htmlFor="name">Full name</label>
        <input name="name" placeholder="Enter full name..." type="text" />

        <label htmlFor="name">Email</label>
        <input name="email" placeholder="Enter email..." type="email" />
        
        <label htmlFor="name">Message</label>
        <textarea rows="6" placeholder="Enter message..." required></textarea>
        <button type="submit">Send message</button>
        </form>
        
      </div>
    </div>
  )
}

export default Contact

