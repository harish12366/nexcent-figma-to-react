
function Body() {
  return (
    <>
    <section className="body-section">
      <div className="body-image">
        <img src="./public/images/body1.png" alt="Pixelgrade Illustration" />
      </div>

      <div className="body-content">
        <h2>
          The unseen of spending three years at Pixelgrade
        </h2>

        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          Sed sit amet justo ipsum. Sed accumsan quam vitae est
          varius fringilla. Pellentesque placerat vestibulum lorem
          sed porta. Nullam mattis tristique iaculis. Nullam
          pulvinar sit amet risus pretium auctor. Etiam quis massa
          pulvinar, aliquam quam vitae, tempus sem. Donec elementum
          pulvinar odio.
        </p>

        <button className="learn-more-btn">Learn More</button>
      </div>
    </section>

      <section className="statistics">
        <div className="statistics-content">
          <h2>
            <span>Helping a local</span>
            <br />
            <strong>business reinvent itself</strong>
          </h2>

          <p>
            We reached here with our hard work and dedication
          </p>
        </div>

       
        <div className="statistics-grid">
        <div className="stat-item">
            <img src="./public/images/c1.png" alt="Members icon" />
            <div>
            <h3>2,245,341</h3>
            <p>Members</p>
            </div>
        </div>

        <div className="stat-item">
            <img src="./public/images/c2.png" alt="Clubs icon" />
            <div>
            <h3>46,328</h3>
            <p>Clubs</p>
            </div>
        </div>

        <div className="stat-item">
            <img src="./public/images/c3.png" alt="Event Bookings icon" />
            <div>
            <h3>828,867</h3>
            <p>Event Bookings</p>
            </div>
        </div>

        <div className="stat-item">
            <img src="./public//images/c4.png" alt="Payments icon" />
            <div>
            <h3>1,926,436</h3>
            <p>Payments</p>
            </div>
        </div>
        </div>

        

      </section>

      {/* Footer Design Section */}
<section className="body2-section">

  <div className="body2-image">
    <img src="./public/images/mob.png" alt="Footer Design Illustration" />
  </div>

  <div className="body2-content">
    <h2>
      How to design your site footer like we did
    </h2>

    <p>
      Donec a eros justo. Fusce egestas tristique ultrices.
      Nam tempor, augue nec tincidunt molestie, massa nunc
      varius arcu, at scelerisque elit erat a magna. Donec
      quis erat at libero ultrices mollis. In hac habitasse
      platea dictumst. Vivamus vehicula leo dui, at porta
      nisi facilisis finibus. In euismod augue vitae nisi
      ultricies, non aliquet urna tincidunt. Integer in nisi
      eget nulla commodo faucibus efficitur quis massa.
      Praesent felis est, finibus et nisi ac, hendrerit
      venenatis libero. Donec consectetur faucibus ipsum id
      gravida.
    </p>

    <button className="body2-btn">Learn More</button>
  </div>

</section>

      {/* Customer Testimonial Section */}
      <section className="testimonial">

        <div className="testimonial-image">
          <img src="./public/images/cus.png" alt="Customer" />
        </div>

        <div className="testimonial-content">

          <p className="testimonial-description">
            Maecenas dignissim justo eget nulla rutrum molestie.
            Maecenas lobortis sem dui, vel rutrum risus tincidunt
            ullamcorper. Proin eu enim metus. Vivamus sed libero
            ornare, tristique quam in, gravida enim. Nullam ut
            molestie arcu, at hendrerit elit. Morbi laoreet elit
            at ligula molestie, nec molestie mi blandit.
            Suspendisse cursus tellus sed augue ultrices, quis
            tristique nulla sodales. Suspendisse eget lorem eu
            turpis vestibulum pretium. Suspendisse potenti.
            Quisque malesuada enim sapien, vitae placerat ante
            feugiat eget. Quisque vulputate odio neque, eget
            efficitur libero condimentum id. Curabitur id nibh
            id sem dignissim finibus ac sit amet magna.
          </p>

          <h3>Tim Smith</h3>

          <p className="testimonial-designation">
            British Dragon Boat Racing Association
          </p>

          <div className="testimonial-bottom">
            <img src="./public/images/cus1.png" alt="Customer logos" />

            <div className="meet-customers">
              <span>Meet all customers</span>
              <img src="./public/images/right.png" alt="Arrow" />            </div>
          </div>

        </div>

      </section>
    {/* Blog Section */}
<section className="blog-section">
  <div className="blog-header">
    <h2>Caring is the new marketing</h2>
    <p>
      The Nexcent blog is the best place to read about the latest membership
      insights, trends and more. See who's joining the community, read about
      how our community are increasing their membership income and lot's more.
    </p>
  </div>

  <div className="blog-cards">

    {/* Card 1 */}
    <div className="blog-card">
      <img src="./public/images/i1.png" alt="Blog 1" />

      <div className="blog-card-content">
        <h3>
          Creating Streamlined Safeguarding Processes with OneRen
        </h3>
        <div className="read-more">
          <span>Readmore</span>
          <img src="./public/images/Right.png" alt="Arrow" />
        </div>
      </div>
    </div>

    {/* Card 2 */}
    <div className="blog-card">
      <img src="./public/images/i2.png" alt="Blog 2" />

      <div className="blog-card-content">
        <h3>
          What are your safeguarding responsibilities and how can you manage them?
        </h3>
        <div className="read-more">
          <span>Readmore</span>
          <img src="./public/images/Right.png" alt="Arrow" />
        </div>
      </div>
    </div>

    {/* Card 3 */}
    <div className="blog-card">
      <img src="./public/images/i3.png" alt="Blog 3" />

      <div className="blog-card-content">
        <h3>
          Revamping the Membership Model with Triathlon Australia
        </h3>
        <div className="read-more">
          <span>Readmore</span>
          <img src="./public/images/Right.png" alt="Arrow" />
        </div>
      </div>
    </div>

  </div>
</section>
      </>

  );
}

export default Body;
