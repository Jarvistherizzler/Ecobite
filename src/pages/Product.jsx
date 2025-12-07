import './Product.css';

const Product = () => {
  return (
    <div className="product">
      {/* Hero Section */}
      <section className="product-hero">
        <div className="container">
          <h1 className="fade-in-up">EcoBite Edible Cutlery</h1>
          <p className="product-subtitle fade-in-up">
            Sustainable, delicious, and innovative dining solution
          </p>
        </div>
      </section>

      {/* Product Overview */}
      <section className="product-overview">
        <div className="container">
          <div className="overview-content">
            <div className="overview-image">
              <div className="product-display">
                <div className="edible-utensil spoon-product">
                  <div className="product-label">Spoon</div>
                </div>
                <div className="edible-utensil fork-product">
                  <div className="product-label">Fork</div>
                </div>
                <div className="edible-utensil knife-product">
                  <div className="product-label">Knife</div>
                </div>
              </div>
            </div>
            <div className="overview-text">
              <h2>What is EcoBite?</h2>
              <p>
                EcoBite is a revolutionary edible cutlery made from 100% natural,
                plant-based ingredients. Our utensils are designed to be eaten after
                your meal, eliminating plastic waste entirely.
              </p>
              <p>
                Each piece is carefully crafted to maintain structural integrity
                throughout your meal while remaining completely edible and delicious.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="container">
          <div className="section-title">
            <h2>How It Works</h2>
            <p>Simple, sustainable, and satisfying</p>
          </div>

          <div className="steps-grid">
            <div className="step-card card">
              <div className="step-number">1</div>
              <h3>Use</h3>
              <p>
                Use EcoBite utensils just like regular cutlery. They're strong
                enough to handle soups, salads, entrees, and desserts.
              </p>
            </div>

            <div className="step-card card">
              <div className="step-number">2</div>
              <h3>Enjoy</h3>
              <p>
                Our utensils stay firm for 30+ minutes in hot food and beverages,
                giving you plenty of time to enjoy your meal.
              </p>
            </div>

            <div className="step-card card">
              <div className="step-number">3</div>
              <h3>Eat or Compost</h3>
              <p>
                After your meal, eat the utensil as a tasty treat or compost it.
                Either way, zero waste!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Features */}
      <section className="product-features">
        <div className="container">
          <h2>What Makes EcoBite Unique</h2>

          <div className="features-list">
            <div className="feature-item">
              <div className="feature-left">
                <div className="feature-emoji">🌾</div>
              </div>
              <div className="feature-right">
                <h3>Natural Ingredients</h3>
                <p>
                  Made from wheat, rice flour, corn starch, and natural seasonings.
                  No artificial additives or preservatives. Suitable for vegetarians.
                </p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-left">
                <div className="feature-emoji">💪</div>
              </div>
              <div className="feature-right">
                <h3>Durability</h3>
                <p>
                  Engineered to maintain structural integrity for extended periods.
                  Won't get soggy or break during your meal.
                </p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-left">
                <div className="feature-emoji">🍃</div>
              </div>
              <div className="feature-right">
                <h3>Flavor Options</h3>
                <p>
                  Available in multiple flavors: Plain, Herb & Garlic, Sweet Cinnamon,
                  and Savory Umami. Choose the perfect complement to your meal.
                </p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-left">
                <div className="feature-emoji">♻️</div>
              </div>
              <div className="feature-right">
                <h3>100% Biodegradable</h3>
                <p>
                  If not eaten, EcoBite utensils decompose naturally in 3-7 days.
                  No landfill burden, no ocean pollution.
                </p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-left">
                <div className="feature-emoji">❤️</div>
              </div>
              <div className="feature-right">
                <h3>Allergy-Friendly Options</h3>
                <p>
                  We offer gluten-free options made from rice and corn. Safe for
                  people with wheat allergies.
                </p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-left">
                <div className="feature-emoji">🌟</div>
              </div>
              <div className="feature-right">
                <h3>Nutritional Value</h3>
                <p>
                  Each utensil contains fiber, vitamins, and minerals. It's not just
                  sustainable – it's nutritious too!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Specs */}
      <section className="product-specs">
        <div className="container">
          <div className="section-title">
            <h2>Product Specifications</h2>
            <p>Technical details and information</p>
          </div>

          <div className="specs-grid">
            <div className="spec-card card">
              <h3>Dimensions</h3>
              <p>Spoon: 15cm × 3cm</p>
              <p>Fork: 16cm × 2.5cm</p>
              <p>Knife: 16cm × 2cm</p>
            </div>

            <div className="spec-card card">
              <h3>Durability</h3>
              <p>Dry: Indefinite shelf life</p>
              <p>In hot liquid: 30-45 minutes</p>
              <p>In cold food: 60+ minutes</p>
            </div>

            <div className="spec-card card">
              <h3>Ingredients</h3>
              <p>Wheat/Rice flour</p>
              <p>Corn starch</p>
              <p>Natural seasonings</p>
              <p>Water</p>
            </div>

            <div className="spec-card card">
              <h3>Storage</h3>
              <p>Store in cool, dry place</p>
              <p>Shelf life: 12 months</p>
              <p>No refrigeration needed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="use-cases">
        <div className="container">
          <div className="section-title">
            <h2>Perfect For</h2>
            <p>Ideal for various occasions and settings</p>
          </div>

          <div className="use-cases-grid">
            <div className="use-case-card card">
              <div className="use-case-icon">🍽️</div>
              <h3>Restaurants & Cafes</h3>
              <p>Enhance your eco-friendly brand image</p>
            </div>

            <div className="use-case-card card">
              <div className="use-case-icon">🎉</div>
              <h3>Events & Parties</h3>
              <p>Zero-waste catering solutions</p>
            </div>

            <div className="use-case-card card">
              <div className="use-case-icon">✈️</div>
              <h3>Airlines & Travel</h3>
              <p>Reduce in-flight waste significantly</p>
            </div>

            <div className="use-case-card card">
              <div className="use-case-icon">🏠</div>
              <h3>Home Use</h3>
              <p>Convenient and sustainable family dining</p>
            </div>

            <div className="use-case-card card">
              <div className="use-case-icon">🎓</div>
              <h3>Schools & Institutions</h3>
              <p>Teach sustainability through action</p>
            </div>

            <div className="use-case-card card">
              <div className="use-case-icon">🚀</div>
              <h3>Food Trucks</h3>
              <p>Stand out with innovative solutions</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Product;
