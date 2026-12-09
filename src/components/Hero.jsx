
function Hero() {
  return (
    <>
    <section className="hero">
      <div className="hero-content">
        <h1>
          Lessons and insights
          <br />
          <span>from 8 years</span>
        </h1>

        <p>
          Where to grow your business as a photographer:
          site or social media?
        </p>

        <button className="register-btn">Register</button>
      </div>

      <div className="hero-image">
        <img
          src="./public/images/illus.png"
          alt="Hero Illustration"
        />
      </div>

      <div className="hero-dots">
        <img src="./public/images/Dot.png" alt="Slide indicators" />
      </div>
    </section>


      <section className="clients">
        <h2>Our Clients</h2>

        <p>
          We have been working with some Fortune 500+ clients
        </p>

        <div className="client-logos">
          <img src="./public/images/clogo.png" alt="Client Logos" />
        </div>
      </section>

      {/* Community Section */}
      <section className="community">
        <h2>
          Manage your entire community in a single system
        </h2>

        <p className="community-subtitle">
          Who is Nextcent suitable for?
        </p>

        <div className="community-cards">
          <div className="community-card">
            <img src="./public/images/icon.png" alt="Membership Organisations" />

            <h3>Membership Organisations</h3>

            <p>
              Our membership management software provides full
              automation of membership renewals and payments
            </p>
          </div>

          <div className="community-card">
            <img src="./public/images/icon1.png" alt="National Associations" />

            <h3>National Associations</h3>

            <p>
              Our membership management software provides full
              automation of membership renewals and payments
            </p>
          </div>

          <div className="community-card">
            <img src="./public/images/icon2.png" alt="Clubs And Groups" />

            <h3>Clubs And Groups</h3>

            <p>
              Our membership management software provides full
              automation of membership renewals and payments
            </p>
          </div>
        </div>
      </section>

    </>
  );
}

export default Hero;
