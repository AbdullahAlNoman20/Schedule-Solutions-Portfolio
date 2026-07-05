import emailjs from '@emailjs/browser';
import SEO from "../../Components/SEO";
import { useRef } from 'react';
import Swal from 'sweetalert2';

const Contact = () => {
  const form = useRef()

  const handelSubmit = (e) => {
    e.preventDefault()
    const serviceId = 'service_jskdy4m';
    const templateId = 'template_4rxz9kn';
    const publicKey = 'siVG8IMv9HLqNG40E';

    if (!e.target.name.value || !e.target.email.value || !e.target.message.value) {
    Swal.fire({
      icon: 'warning',
      title: 'Oops...',
      text: 'Please fill in all the fields before submitting!',
      confirmButtonColor: '#194DB1',
    });
    return; 
  }
    emailjs.sendForm(serviceId, templateId, form.current, { publicKey })
      .then(
        () => {
          console.log('SUCCESS!');
          
          Swal.fire({
          icon: 'success',
          title: 'Mail Sent!',
          text: 'Your message was successfully sent. We will reach you soon.',
          confirmButtonColor: '#194DB1',
        });
          
        },
        (error) => {
          Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'Something went wrong. You can also send us a mail at schedulesolutions69@gmail.com',
          confirmButtonColor: '#194DB1',
        });
          console.log('FAILED...', error.text);
        },
      );

    
  }
  return (
    <>
      <SEO
        title="ContactUs - SCHEDULE SOLUTIONS"
        description="Ready to transform your business? Contact SCHEDULE SOLUTIONS for MCA leads, customer support, telemarketing services. Based in Bangladesh, serving USA & Canada. Get free quote now!"
        keywords="contact SCHEDULE SOLUTIONS, BPO inquiry, get quote, MCA leads contact, customer support inquiry"
        url="https://schedulesolutionsbpo.com/contact_us"
        image="/Contact Us (2).webp"
      />
      <main className="text-gray-800 font-urbanist">
        {/*Hero Section with Background Image*/}
        <div
          className="bg-cover bg-top flex justify-center items-center  py-32 h-[60vh] text-center  relative"
          style={{
            backgroundImage: "url('/Contact Us (2).webp')",
          }}
        >
          <div className="absolute inset-0 bg-BlueDark/70"></div>
          <div className="relative z-10 text-white">
            <h1 className="text-5xl font-bold mb-4">Contact Us</h1>
            <p className="text-lg max-w-2xl mx-auto">
              We’re here to answer your questions and discuss how we can work
              together.
            </p>
          </div>
        </div>

        {/* Contact Section */}
        <section className="py-20 px-6 md:px-12 bg-[#dcf7f9]">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            {/* Left Side Info */}
            <div>
              <h2 className="text-4xl font-bold mb-6 text-[#194DB1]">
                Get In Touch
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                We’d love to hear from you. Whether you’re looking for support,
                collaboration, or just want to say hi — reach out and our team
                will get back to you soon.
              </p>
              <ul className="space-y-4 text-lg text-gray-700">
                <li>
                  <span className="font-semibold text-[#194DB1]">Headquater:</span>{" "}
                   Birulia, Savar, Dhaka, Bangladesh
                </li>
                <li>
                  <span className="font-semibold text-[#194DB1]">Phone:</span>{" "}
                  +8801700649963
                </li>
                <li>
                  <span className="font-semibold text-[#194DB1]">US Line:</span>{" "}
                  +1 (352) 832-4167
                </li>
                <li>
                  <span className="font-semibold text-[#194DB1]">Email:</span>{" "}
                  sales@schedulesolutionsbpo.com 
                </li>
                <li>
                  <span className="font-semibold text-[#194DB1]">Operating:</span>{" "}
                 Worldwide (Remote): SAVAR, DHAKA, BANGLADESH 1340
                </li>
              </ul>

              <div className="mt-8 flex gap-4">
                
              </div>
            </div>

            {/*Right Side Form */}
            <div className="bg-white rounded-2xl shadow-md border border-[#C0CDEB] p-8">
              <h3 className="text-2xl font-semibold mb-6 text-center text-[#194DB1]">
                Send Us a Message
              </h3>
              <form ref={form} className="space-y-5" onSubmit={handelSubmit}>
                <div>
                  <label className="block text-sm font-medium mb-2 text-[#2F8266]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    name="name"
                    className="w-full px-4 py-3 border border-[#C0CDEB] rounded-lg focus:outline-none focus:border-[#194DB1]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-[#2F8266]">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 border border-[#C0CDEB] rounded-lg focus:outline-none focus:border-[#194DB1]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2 text-[#2F8266]">
                    Message
                  </label>
                  <textarea
                    rows="5"
                    name="message"
                    placeholder="Write your message..."
                    className="w-full px-4 py-3 border border-[#C0CDEB] rounded-lg focus:outline-none focus:border-[#194DB1]"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#2F8266] hover:bg-[#194DB1] text-white font-semibold py-3 rounded-lg transition-all duration-300"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <div
          className="bg-cover bg-center py-16 text-center relative"
          style={{
            backgroundImage: "url('/Dont-Wait-Any-Longer.webp')",
          }}
        >
          <div className="absolute inset-0 bg-BlueDark/75"></div>
          <div className="relative z-10 text-white">
            <h2 className="text-4xl font-bold mb-3">Don’t Wait Any Longer</h2>
            <p className="text-lg mb-6">
              Your Next Opportunity Begins Here
            </p>
            <p className="text-lg mb-6">
              From Leads to Revenue — We Make It Happen. 
            </p>
            <p className="mb-2 text-md">schedulesolutions69@gmail.com</p>
            <p className="mb-8 text-md">+8801700649963</p>
          </div>
        </div>
      </main>
    </>
  );
};

export default Contact;
