import { useState } from 'react';
import './FAQ.css';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "What is EcoBite made from?",
      answer: "EcoBite utensils are made from 100% natural, plant-based ingredients including wheat flour, rice flour, corn starch, and natural seasonings. We use no artificial additives, preservatives, or chemicals."
    },
    {
      question: "How long do EcoBite utensils last during a meal?",
      answer: "Our utensils are designed to maintain their structural integrity for 30-45 minutes in hot liquids and 60+ minutes in cold foods. This gives you plenty of time to enjoy your meal without any sogginess or breaking."
    },
    {
      question: "Do they really taste good?",
      answer: "Yes! We've developed multiple flavor options including Plain, Herb & Garlic, Sweet Cinnamon, and Savory Umami. Many customers enjoy eating the utensils as a tasty snack after their meal. Think of them as an edible breadstick!"
    },
    {
      question: "What if I don't want to eat the utensil?",
      answer: "No problem! If you choose not to eat it, EcoBite utensils are 100% biodegradable and will decompose naturally in just 3-7 days. You can compost them or simply dispose of them knowing they won't harm the environment."
    },
    {
      question: "Are EcoBite utensils suitable for people with allergies?",
      answer: "We offer both regular and gluten-free options. Our gluten-free utensils are made from rice and corn flour, making them safe for people with wheat allergies. Please check the ingredient list for specific dietary concerns."
    },
    {
      question: "How should I store EcoBite utensils?",
      answer: "Store them in a cool, dry place, just like you would store crackers or cookies. They have a shelf life of 12 months and don't require refrigeration. Keep them away from moisture to maintain their durability."
    },
    {
      question: "Can EcoBite utensils be used with hot food?",
      answer: "Absolutely! Our utensils are designed to withstand hot foods and beverages. They maintain their firmness for 30-45 minutes even in hot soup or coffee."
    },
    {
      question: "How much do EcoBite utensils cost?",
      answer: "We offer competitive pricing for both individual consumers and businesses. Contact us for current pricing and bulk order discounts. We believe sustainability should be accessible to everyone."
    },
    {
      question: "Are EcoBite utensils vegan?",
      answer: "Yes! All our utensils are 100% plant-based and suitable for vegans and vegetarians."
    },
    {
      question: "What's the environmental impact compared to plastic?",
      answer: "Plastic utensils take up to 1,000 years to decompose. EcoBite utensils either get eaten (zero waste) or decompose in 3-7 days. We also use significantly less energy and water in production compared to plastic manufacturing."
    },
    {
      question: "Can businesses order in bulk?",
      answer: "Yes! We offer bulk ordering options for restaurants, cafes, catering companies, airlines, and other businesses. Contact us for wholesale pricing and customization options."
    },
    {
      question: "Do you offer custom flavors or branding?",
      answer: "For large bulk orders, we can discuss custom flavor development and branded packaging options. Get in touch with our team to explore possibilities."
    },
    {
      question: "How does EcoBite compare to wooden or bamboo utensils?",
      answer: "While wooden and bamboo utensils are better than plastic, they still create waste. EcoBite is unique because it's completely edible - you can eat it! Plus, our utensils add nutritional value and flavor to your meal."
    },
    {
      question: "What inspired the creation of EcoBite?",
      answer: "EcoBite was created during the Young Inventors program when we recognized the massive environmental problem caused by single-use plastic utensils. We wanted to create a solution that was both practical and sustainable."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq">
      {/* Hero Section */}
      <section className="faq-hero">
        <div className="container">
          <h1 className="fade-in-up">Frequently Asked Questions</h1>
          <p className="faq-subtitle fade-in-up">
            Everything you need to know about EcoBite
          </p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-content">
        <div className="container">
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`faq-item card ${openIndex === index ? 'active' : ''}`}
                onClick={() => toggleFAQ(index)}
              >
                <div className="faq-question">
                  <h3>{faq.question}</h3>
                  <span className="faq-icon">{openIndex === index ? '−' : '+'}</span>
                </div>
                {openIndex === index && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="faq-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Still have questions?</h2>
            <p>We're here to help! Reach out to our team for more information.</p>
            <a href="/contact" className="btn btn-primary">
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
