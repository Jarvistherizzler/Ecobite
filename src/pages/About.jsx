import './About.css';

const About = () => {
  return (
    <div className="about">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <h1 className="fade-in-up">About EcoBite</h1>
          <p className="about-subtitle fade-in-up">
            Our mission to eliminate plastic waste, one edible utensil at a time
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="our-story">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2>Our Story</h2>
              <p>
                EcoBite was born from a simple observation: billions of plastic utensils
                are used once and thrown away every single day, polluting our oceans and
                harming our planet. We knew there had to be a better way.
              </p>
              <p>
                During the Young Inventors program, we asked ourselves: "What if cutlery
                could be part of the meal instead of waste?" This question sparked an
                innovative idea that would change how we think about disposable utensils.
              </p>
              <p>
                After months of research, experimentation, and taste testing, EcoBite
                was created – a delicious, nutritious, and completely edible alternative
                to plastic cutlery.
              </p>
            </div>
            <div className="story-image">
              <div className="story-icon">💡</div>
            </div>
          </div>
        </div>
      </section>

      {/* The Problem Section */}
      <section className="problem-section">
        <div className="container">
          <div className="section-title">
            <h2>The Problem We're Solving</h2>
            <p>Understanding the plastic waste crisis</p>
          </div>

          <div className="problem-grid">
            <div className="problem-card card">
              <div className="problem-icon">🌊</div>
              <h3>Ocean Pollution</h3>
              <p>
                Over 40 billion plastic utensils end up in our oceans each year,
                harming marine life and ecosystems.
              </p>
            </div>

            <div className="problem-card card">
              <div className="problem-icon">⏰</div>
              <h3>Slow Decomposition</h3>
              <p>
                Plastic utensils take up to 1,000 years to decompose, leaving a
                lasting impact on our environment.
              </p>
            </div>

            <div className="problem-card card">
              <div className="problem-icon">🔥</div>
              <h3>Carbon Footprint</h3>
              <p>
                Manufacturing plastic cutlery releases tons of CO2 into the atmosphere,
                contributing to climate change.
              </p>
            </div>

            <div className="problem-card card">
              <div className="problem-icon">🗑️</div>
              <h3>Landfill Overflow</h3>
              <p>
                Single-use plastics fill landfills at an alarming rate, taking up
                valuable space and leaching toxins.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Solution Section */}
      <section className="solution-section">
        <div className="container">
          <h2>Our Solution</h2>
          <div className="solution-content">
            <p>
              EcoBite tackles this global problem with an innovative, delicious solution.
              Our edible cutlery is:
            </p>
            <ul className="solution-list">
              <li>
                <span className="check-icon">✓</span>
                <strong>Made from natural ingredients</strong> – wheat, rice, corn, and natural flavors
              </li>
              <li>
                <span className="check-icon">✓</span>
                <strong>100% biodegradable</strong> – if not eaten, it decomposes in just 3-7 days
              </li>
              <li>
                <span className="check-icon">✓</span>
                <strong>Durable and functional</strong> – stays firm for 30+ minutes in hot food
              </li>
              <li>
                <span className="check-icon">✓</span>
                <strong>Nutritious and tasty</strong> – adds extra flavor and nutrients to your meal
              </li>
              <li>
                <span className="check-icon">✓</span>
                <strong>Zero waste</strong> – no packaging waste, no plastic pollution
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="vision-section">
        <div className="container">
          <div className="vision-content">
            <h2>Our Vision</h2>
            <p>
              We envision a world where single-use plastic is a thing of the past.
              Where every meal contributes to a healthier planet, not a more polluted one.
              Where sustainability and convenience go hand in hand.
            </p>
            <p>
              Through EcoBite, we're not just offering an alternative to plastic cutlery
              – we're pioneering a movement towards conscious consumption and innovative
              sustainability solutions.
            </p>
            <div className="vision-icon">🌍</div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <div className="section-title">
            <h2>Young Inventors, Big Impact</h2>
            <p>Created with passion during the Young Inventors program</p>
          </div>
          <div className="team-card card">
            <p>
              EcoBite was developed as part of the Young Inventors program, where students
              tackle real-world problems with creative, innovative solutions. Our team is
              passionate about environmental sustainability and committed to making a
              tangible difference in reducing plastic waste.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
