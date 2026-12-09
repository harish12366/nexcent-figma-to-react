
function Footer() {
  return (
    <>
      {/* Footer CTA */}
      <section className="footer-cta">
        <h2>
          Pellentesque suscipit fringilla
          <br />
          libero eu.
        </h2>

        <button className="demo-btn">
          Get a Demo
          <img src="./public/images/Down.png" alt="Arrow" />
        </button>
      </section>

      {/* Main Footer */}
      <footer className="footer">
        <div className="footer-company-info">
          <div className="footer-logo">
            <img src="./public/images/nex.png" alt="Nexcent Logo" />
            <h2>Nexcent</h2>
          </div>

          <p>Copyright © 2020 Nexcent ltd.</p>
          <p>All rights reserved</p>

          <img
            className="social-links"
            src="./public/images/sl.png"
            alt="Social media links"
          />
        </div>

        <div className="footer-column">
          <h3>Company</h3>
          <a href="#">About us</a>
          <a href="#">Blog</a>
          <a href="#">Contact us</a>
          <a href="#">Pricing</a>
          <a href="#">Testimonials</a>
        </div>

        <div className="footer-column">
          <h3>Support</h3>
          <a href="#">Help center</a>
          <a href="#">Terms of service</a>
          <a href="#">Legal</a>
          <a href="#">Privacy policy</a>
          <a href="#">Status</a>
        </div>

        <div className="footer-column footer-subscribe">
          <h3>Stay up to date</h3>

          <div className="email-box">
            <input type="email" placeholder="Your email address" />
            <img src="./public/images/Vector.png" alt="Send" />
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
