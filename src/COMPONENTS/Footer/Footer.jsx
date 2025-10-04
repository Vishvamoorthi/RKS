import "./Footer.css";

export default function Footer(){
return(
    <footer class="footer">
        <div class="footer-container">
            <div class="footer-content">
              
                <div class="footer-section">
                    <h3>About Us</h3>
                    <p>We are a passionate team dedicated to creating amazing web experiences. Our mission is to help businesses grow through innovative digital solutions.</p>
                    <div class="social-icons">
<a href="https://facebook.com" class="social-icon" title="Facebook"> <img src="/ASSETS/Images/SocialMedia/Facebook.png" alt="Facebook" /></a>
<a href="https://twitter.com" class="social-icon" title="Twitter">  <img src="/ASSETS/Images/SocialMedia/Twitter.png" alt="Twitter" /></a>
<a href="https://instagram.com" class="social-icon" title="Instagram"> <img src="/ASSETS/Images/SocialMedia/Instagram.jpg" alt="Instagram" /></a>
<a href="https://linkedin.com" class="social-icon" title="LinkedIn"> <img src="/ASSETS/Images/SocialMedia/Linkedin.png" alt="LinkedIn" /></a>
<a href="https://youtube.com" class="social-icon" title="YouTube">  <img src="/ASSETS/Images/SocialMedia/youtube.png" alt="YouTube" /></a>
                    </div>
                </div>
               
                <div class="footer-section">
                    <h3>Our Services</h3>
                    <ul>
                        <li><a href="#web-design">Web Design</a></li>
                        <li><a href="#web-development">Web Development</a></li>
                        <li><a href="#seo">SEO Services</a></li>
                        <li><a href="#digital-marketing">Digital Marketing</a></li>
                        <li><a href="#ecommerce">E-commerce Solutions</a></li>
                        <li><a href="#support">Support & Maintenance</a></li>
                    </ul>
                </div>

                <div class="footer-section">
                    <h3>Stay Connected</h3>
                    <p>📧 info@yourwebsite.com</p>
                    <p>📞 +91 7448772834</p>
                    <p>📍 White house, Pennsylvania Avenue NW in Washington, D.C.</p>
               </div>
            </div>


            <div class="footer-bottom">
                <p>&copy; 2025 Your Website Name. All rights reserved.</p>
                <div className="privacy">
                    <a href="#privacy" >Privacy Policy</a>
                    <a href="#terms" >Terms of Service</a>
                </div>
            </div>
        </div>
    </footer>
    );
};