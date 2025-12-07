import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content fade-in-up">
            <h1>Eat Your Cutlery, Save the Planet</h1>
            <p className="hero-tagline">
              EcoBite offers delicious, 100% edible cutlery that eliminates plastic waste one bite at a time.
            </p>
            <div className="hero-buttons">
              <Link to="/product" className="btn btn-primary">
                Discover EcoBite
              </Link>
              <Link to="/about" className="btn btn-secondary">
                Our Story
              </Link>
            </div>
          </div>
          <div className="hero-image">
            <div className="cutlery-display">
              <div className="edible-utensil spoon">
                <div className="utensil-label">Plain</div>
              </div>
              <div className="edible-utensil fork">
                <div className="utensil-label">Herb & Garlic</div>
              </div>
              <div className="edible-utensil knife">
                <div className="utensil-label">Cinnamon</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="section-title">
            <h2>Why Choose EcoBite?</h2>
            <p>Innovative solutions for a sustainable future</p>
          </div>

          <div className="features-grid">
            <div className="feature-card card">
              <div className="feature-icon">🌍</div>
              <h3>Eco-Friendly</h3>
              <p>
                100% biodegradable and made from natural ingredients. No plastic, no waste.
              </p>
            </div>

            <div className="feature-card card">
              <div className="feature-icon">😋</div>
              <h3>Delicious</h3>
              <p>
                Available in multiple flavors. Why throw away cutlery when you can eat it?
              </p>
            </div>

            <div className="feature-card card">
              <div className="feature-icon">💪</div>
              <h3>Durable</h3>
              <p>
                Strong enough to handle any meal, yet dissolves safely in water after use.
              </p>
            </div>

            <div className="feature-card card">
              <div className="feature-icon">♻️</div>
              <h3>Sustainable</h3>
              <p>
                Made from sustainable, plant-based ingredients with minimal carbon footprint.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="impact">
        <div className="container">
          <div className="section-title">
            <h2>Our Impact</h2>
            <p>Making a difference together</p>
          </div>

          <div className="impact-stats">
            <div className="stat-card card">
              <div className="stat-number">40 Billion</div>
              <div className="stat-label">Plastic utensils used annually</div>
            </div>

            <div className="stat-card card">
              <div className="stat-number">100%</div>
              <div className="stat-label">Biodegradable ingredients</div>
            </div>

            <div className="stat-card card">
              <div className="stat-number">0</div>
              <div className="stat-label">Plastic waste generated</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="container">
          <div className="section-title">
            <h2>What People Say</h2>
            <p>Loved by eco-conscious consumers</p>
          </div>

          <div className="testimonials-grid">
            <div className="testimonial-card card">
              <p className="testimonial-text">
                "EcoBite is a game-changer! I love that I can eat my spoon after dessert. It's delicious and guilt-free!"
              </p>
              <p className="testimonial-author">- Sarah J.</p>
            </div>

            <div className="testimonial-card card">
              <p className="testimonial-text">
                "Finally, a solution to single-use plastic cutlery. EcoBite is perfect for our restaurant!"
              </p>
              <p className="testimonial-author">- Michael Chen, Restaurant Owner</p>
            </div>

            <div className="testimonial-card card">
              <p className="testimonial-text">
                "My kids think it's so cool to eat their forks! Great way to teach them about sustainability."
              </p>
              <p className="testimonial-author">- Emma R., Parent</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Make a Difference?</h2>
            <p>Join the movement towards a plastic-free future</p>
            <Link to="/contact" className="btn btn-primary">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
