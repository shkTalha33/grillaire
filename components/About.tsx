export default function About() {
  return (
    <section id="about" className="pt-100">
      <div className="brush-top"></div>
      <div className="wrapper services flex-row">
        <div className="p-30">
          <img src="/images/chef.png" alt="" />
          <p>Experienced chefs</p>
        </div>
        <div className="p-30">
          <img src="/images/recipe-book.png" alt="" />
          <p>Original recipes</p>
        </div>
        <div className="p-30">
          <img src="/images/ice-bucket.png" alt="" />
          <p>Fresh ingredients</p>
        </div>
        <div className="p-30">
          <img src="/images/location.png" alt="" />
          <p>convenient location</p>
        </div>
      </div>
      {/*/.services*/}
      <div className="bg-hidden">
        <div className="wrapper pb-50 pt-100 flex-row about-content">
          <div className="about-text">
            <span className="suptitle">Few words about us</span>
            <h2>About us</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repudiandae repellendus enim velit consequatur nemo, porro inventore dignissimos, atque laboriosam aspernatur eum deleniti sit explicabo culpa, voluptas saepe. Voluptates, exercitationem, est.</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repudiandae repellendus enim velit consequatur nemo, porro inventore dignissimos, atque laboriosam aspernatur eum deleniti sit explicabo culpa, voluptas saepe. Voluptates, exercitationem, est.</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repudiandae repellendus enim velit consequatur nemo, porro inventore dignissimos, atque laboriosam aspernatur eum deleniti sit explicabo culpa, voluptas saepe. Voluptates, exercitationem, est.</p>
            <img className="signature-about" src="/images/signature.png" alt="" />
            <div className="wrapper-count flex-row">
              <div>
                <p><span className="counter">150</span>+</p>
                <p>VISITORS DAILY</p>
              </div>
              <div>
                <p><span className="counter">100</span>%</p>
                <p>POSITIVE FEEDBACK</p>
              </div>
              <div>
                <p><span className="counter">25</span>+</p>
                <p>AWARDS</p>
              </div>
            </div>
            {/*/.wrapper-count*/}
          </div>
          {/*/.about-text*/}
          <div className="about-img">
            <img className="about-small-img" src="/images/about-small.jpg" alt="" />
            <img className="about-big-img" src="/images/about-big.png" alt="" />
          </div>
        </div>
        {/*/.about-content*/}
        <div className="wrapper pb-50 team">
          <span className="suptitle">Meet Our Chefs</span>
          <h2>Our Chefs</h2>
          <div className="owl-carousel owl-theme" id="owl-chefs">
            <div className="item">
              <img src="/images/chef-team1.jpg" alt="" />
              <div className="about-chef pos-ab flex-row">
                <ul className="chef-social">
                  <li><a href="#"><i className="fab fa-facebook-f"></i></a></li>
                  <li><a href="#"><i className="fab fa-twitter"></i></a></li>
                  <li><a href="#"><i className="fab fa-instagram"></i></a></li>
                  <li><a href="#"><i className="fab fa-youtube"></i></a></li>
                </ul>
                <h3>Jeremy White</h3>
                <p className="subtitle">Pasta chef</p>
              </div>
              {/*/.about-chef*/}
            </div>
            <div className="item">
              <img src="/images/chef-team3.jpg" alt="" />
              <div className="about-chef pos-ab flex-row">
                <ul className="chef-social">
                  <li><a href="#"><i className="fab fa-facebook-f"></i></a></li>
                  <li><a href="#"><i className="fab fa-twitter"></i></a></li>
                  <li><a href="#"><i className="fab fa-instagram"></i></a></li>
                  <li><a href="#"><i className="fab fa-youtube"></i></a></li>
                </ul>
                <h3>Olivia Grosh</h3>
                <p className="subtitle">Pasta chef</p>
              </div>
              {/*/.about-chef*/}
            </div>
            <div className="item">
              <img src="/images/chef-team6.jpg" alt="" />
              <div className="about-chef pos-ab flex-row">
                <ul className="chef-social">
                  <li><a href="#"><i className="fab fa-facebook-f"></i></a></li>
                  <li><a href="#"><i className="fab fa-twitter"></i></a></li>
                  <li><a href="#"><i className="fab fa-instagram"></i></a></li>
                  <li><a href="#"><i className="fab fa-youtube"></i></a></li>
                </ul>
                <h3>Richard Nauz</h3>
                <p className="subtitle">Pasta chef</p>
              </div>
              {/*/.about-chef*/}
            </div>
            <div className="item">
              <img src="/images/chef-team7.jpg" alt="" />
              <div className="about-chef pos-ab flex-row">
                <ul className="chef-social">
                  <li><a href="#"><i className="fab fa-facebook-f"></i></a></li>
                  <li><a href="#"><i className="fab fa-twitter"></i></a></li>
                  <li><a href="#"><i className="fab fa-instagram"></i></a></li>
                  <li><a href="#"><i className="fab fa-youtube"></i></a></li>
                </ul>
                <h3>Sofia Mayer</h3>
                <p className="subtitle">Pasta chef</p>
              </div>
              {/*/.about-chef*/}
            </div>
          </div>
        </div>
        {/*/.team*/}
      </div>
      {/*/.bg-hidden*/}
      <div className="brush-bottom"></div>
    </section>
  );
}
