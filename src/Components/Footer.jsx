import React from "react";
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { BiLogoGmail } from "react-icons/bi";
import { SiGmail } from "react-icons/si";
const Footer = () => {
  return (
    <footer
    style={{
          backgroundImage: "url('/pattern.webp')",
        }}
    className="bg-BlueDark bg-center bg-cover text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Company Info */}
        <div>
          <h2 className="text-3xl font-bold font-urbanist mb-5 text-SkyBlueDark">SCHEDULE SOLUTIONS</h2>
          <p className="text-gray-200 leading-relaxed mb-6">
            At SCHEDULE SOLUTIONS, we deliver reliable and result-driven services using skilled teams,
            cutting-edge technology, and a client-first mindset to help your business grow efficiently.
          </p>
          <div className="flex space-x-4">
            <a target="_blank" href="https://www.facebook.com/profile.php?id=61550989898958&rdid=EbwR9S2NcxoNB2De&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1BHvEJKb5q%2F#" className="bg-SkyBlueLight hover:bg-SkyBlueDark text-BlueDark hover:text-white p-3 rounded-full transition duration-300">
              <FaFacebookF />
            </a>
            <a target="_blank" href="https://www.linkedin.com/in/md-emon-b069b6398" className="bg-SkyBlueLight hover:bg-SkyBlueDark text-BlueDark hover:text-white p-3 rounded-full transition duration-300">
              <FaLinkedinIn />
            </a>
            <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=schedulesolutions69@gmail.com&su=I%20want%20to%20connect%20with%20you&body=Hello%20there`}
                        target="_blank" className="bg-SkyBlueLight hover:bg-SkyBlueDark text-BlueDark hover:text-white p-3 rounded-full transition duration-300">
              <BiLogoGmail />
            </a>
          </div>
        </div>

        {/*Quick Links*/}
        <div>
          <h3 className="text-2xl font-semibold font-urbanist mb-5 text-SkyBlueDark">Quick Links</h3>
          <ul className="space-y-3 text-gray-200">
            <li><NavLink className="hover:text-SkyBlueDark transition duration-300" to={'/'}>Home</NavLink></li>
            <li><NavLink className="hover:text-SkyBlueDark transition duration-300" to={'/about_us'}>About Us</NavLink></li>
            <li><NavLink className="hover:text-SkyBlueDark transition duration-300" to={'/customer_support'}>Services</NavLink></li>
            <li><NavLink className="hover:text-SkyBlueDark transition duration-300" to={'/contact_us'}>Contact</NavLink></li>
            <li><NavLink className="hover:text-SkyBlueDark transition duration-300" to={'/blog'}>Blog</NavLink></li>

          </ul>
        </div>

        {/*Services*/}
        <div>
          <h3 className="text-2xl font-semibold font-urbanist mb-5 text-SkyBlueDark">Our Services</h3>
          <ul className="space-y-3 text-gray-200"> 
            <li><NavLink className="hover:text-SkyBlueDark transition duration-300" to={'/customer_support'}>Customer Support</NavLink></li>
            <li><NavLink className="hover:text-SkyBlueDark transition duration-300" to={'/back_office_support'}>Back Office Support</NavLink></li>
            <li><NavLink className="hover:text-SkyBlueDark transition duration-300" to={'/telemarketing_sales'}> Telemarketing Services</NavLink></li>
            <li><NavLink className="hover:text-SkyBlueDark transition duration-300" to={'/virtual_assistant'}> Virtual Assistance</NavLink></li>
            <li><NavLink className="hover:text-SkyBlueDark transition duration-300" to={'/digital_marketing_support'}> Digital Marketing Support</NavLink></li>

          </ul>
        </div>

        {/*Contact Info*/}
        <div className="">
          <h3 className="text-2xl font-semibold font-urbanist mb-5 text-SkyBlueDark">Get in Touch</h3>
          <ul className="space-y-4 text-gray-200">
            <li className="flex items-start space-x-3">
              <FaMapMarkerAlt className="text-SkyBlueDark text-xl mt-1" />
              <span> Birulia, Savar, Dhaka, Bangladesh</span>
            </li>
            <li className="flex items-center space-x-3 ">
              <SiGmail  className="text-SkyBlueDark text-xl" />
              <span>schedulesolutions69@gmail.com</span>
            </li>
            <li className="flex items-center space-x-3 ">
              <SiGmail  className="text-SkyBlueDark text-xl" />
              <span>sales@schedulesolutionsbpo.com </span>
            </li>
            <li className="flex items-center space-x-3">
              <FaPhoneAlt className="text-SkyBlueDark text-xl" />
              <span>+8801700649963</span>
            </li>
            <li className="flex items-center space-x-3">
              <FaPhoneAlt className="text-SkyBlueDark text-xl" />
              <span>US LINE: +1 (352) 832-4167</span>
            </li>
            <li className="flex items-center space-x-3">
              <FaWhatsapp className="text-SkyBlueDark text-xl" />
              <span>+8801700649963</span>
            </li>
          </ul>
        </div>
      </div>

      {/*Divider*/}
      <div className="border-t border-SkyBlueMedium mt-16 pt-8 text-center text-gray-300">
        <p className="text-sm tracking-wide">
          © {new Date().getFullYear()} <span className="text-SkyBlueDark font-semibold">SCHEDULE SOLUTIONS</span>. All Rights Reserved.
        </p>
        <p className="text-sm mt-2 text-gray-400">Designed & Developed by <a target="_blank" href="https://www.linkedin.com/company/techofsolution"><span className="text-SkyBlueDark font-medium">Takeof Solution Ltd.</span></a></p>
      </div>
    </footer>
  );
};

export default Footer;
