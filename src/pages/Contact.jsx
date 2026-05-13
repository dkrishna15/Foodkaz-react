import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Contact() {
  return (
    <>
      <Navbar />

      <section className='page-banner'>
        <h1>Contact Us</h1>
      </section>

      <section className='contact-section'>
        <div className='contact-box'>
          <input type='text' placeholder='Your Name' />

          <input type='email' placeholder='Your Email' />

          <textarea
            rows='6'
            placeholder='Your Message'
          ></textarea>

          <button>Send Message</button>
        </div>
      </section>

      <Footer />
    </>
  )
}

export default Contact