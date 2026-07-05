import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
        <div className="footer-content">
            <div className="footer-content-left">
                <img src={assets.logo} alt="" />
                <p>At Food Del, we bring your favorite meals straight to your doorstep. From local street food to premium restaurant dishes, our mission is to make food ordering fast, easy, and delightful. We partner with trusted kitchens to ensure quality, freshness, and great taste in every bite. Order online, track your delivery in real time, and enjoy delicious food anytime, anywhere.We focus on quality, hygiene, and speed, ensuring that every order is prepared with care and delivered fresh to your doorstep. With easy navigation, secure payments, real-time order tracking, and responsive customer support, we aim to create a seamless food ordering journey. From busy weekdays to relaxed weekends, from solo dinners to family feasts, Food Del is your trusted companion for satisfying hunger anytime, anywhere. Our mission is not just to deliver food, but to deliver happiness, convenience, and memorable dining experiences to every customer we serve.</p>
                <div className="footer-social-icons">
                    <img src={assets.facebook_icon} alt="" />
                    <img src={assets.twitter_icon} alt="" />
                    <img src={assets.linkedin_icon} alt="" />
                </div>
            </div>
            <div className="footer-content-center">
                <h2>COMPANY</h2>
                <ul>
                    <li>Home</li>
                    <li>About us</li>
                    <li>Delivery</li>
                    <li>Privacy Policy</li>
                </ul>
                
            </div>
            <div className="footer-content-right">
                <h2>GET IN TOUCH</h2>
                <ul>
                    <li>+1-221-364-6281</li>
                    <li>contact@tomato.com</li>
                </ul>
            </div>
            
        </div>
        <hr />
        <p className="footer-copyright">Copyright 2026 2 tomato.com -All Right Reserved.</p>
    </div>
  )
}

export default Footer
