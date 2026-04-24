import React from "react";
import "./Home.css";

const trendingRecipes = [
  {
    id: 1,
    title: "Avocado Toast Delight",
    desc: "Fresh avocado with crisp toast and toppings.",
    img: "src/assets/homerec1.jpg",
  },
  {
    id: 2,
    title: "Grilled Veggie Plate",
    desc: "Healthy grilled vegetables with seasoning.",
    img: "src/assets/homerec2.jpg",
  },
  {
    id: 3,
    title: "Chocolate Cake Treat",
    desc: "Rich and moist dessert for chocolate lovers.",
    img: "src/assets/homerec3.jpg",
  },
];

const latestRecipes = [
  {
    id: 1,
    title: "Creamy Garlic Pasta Recipe",
    desc: "A smooth and flavorful pasta dish for dinner.",
    img: "src/assets/home4.png",
  },
  {
    id: 2,
    title: "Classic Chocolate Lava Cake",
    desc: "Soft cake with a molten chocolate center.",
    img: "src/assets/home5.jpg",
  },
  {
    id: 3,
    title: "Mediterranean Skewers",
    desc: "Fresh grilled skewers packed with flavor.",
    img: "src/assets/home6.webp",
  },
  {
    id: 4,
    title: "Healthy Buddha Bowl",
    desc: "Nutritious bowl with greens, grains, and protein.",
    img: "src/assets/home7.webp",
  },
];

const categories = [
  "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500",
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500",
  "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500",
  "https://images.unsplash.com/photo-1547592180-85f173990554?w=500",
  "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500",
];

const features = [
  {
    id: 1,
    title: "Discover New Recipes",
    text: "Explore a wide collection of delicious and easy-to-make recipes.",
  },
  {
    id: 2,
    title: "Easy to Follow",
    text: "Step-by-step instructions for beginners and food lovers.",
  },
  {
    id: 3,
    title: "Healthy Choices",
    text: "Find fresh, balanced, and healthy meal inspirations.",
  },
];

const Home= () => {
  return (
    <div className="page">
      {/* HERO */}
      <section className="hero">
        <div className="hero-overlay">
          <div className="badge">New Recipes</div>
          <h1>Discover Delicious Recipes Every Day</h1>
          <p>
            Explore mouth-watering dishes, healthy meals, and quick ideas for
            every occasion.
          </p>
          <div className="hero-buttons">
            <button className="primary-btn">Explore</button>
            <button className="secondary-btn">Watch Video</button>
          </div>
        </div>
      </section>

      {/* TRENDING */}
      <section className="section">
        <div className="section-head">
          <h2>Trending Now</h2>
          <span>See all</span>
        </div>
        <div className="card-grid three">
          {trendingRecipes.map((item) => (
            <div className="recipe-card small" key={item.id}>
              <img src={item.img} alt={item.title} />
              <div className="recipe-content">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* LATEST RECIPES */}
      <section className="section">
        <div className="section-head">
          <h2>Latest Recipes</h2>
          <span>See all</span>
        </div>
        <div className="card-grid two">
          {latestRecipes.map((item) => (
            <div className="recipe-card large" key={item.id}>
              <img src={item.img} alt={item.title} />
              <div className="recipe-content">
                <span className="tag">Recipe</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* POPULAR CATEGORIES */}
      <section className="section">
        <div className="section-head">
          <h2>Popular Categories</h2>
          <span>Browse</span>
        </div>
        <div className="category-grid">
          {categories.map((img, index) => (
            <div className="category-card" key={index}>
              <img src={img} alt={`category-${index}`} />
            </div>
          ))}
        </div>
      </section>

      {/* WHY JOIN */}
      <section className="section why-join">
        <div className="why-left">
          <img
            src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800"
            alt="food"
          />
        </div>
        <div className="why-right">
          <h2>Why Join Us?</h2>
          <p>
            Learn cooking, discover exciting recipes, and enjoy a better food
            experience every day.
          </p>

          <div className="feature-list">
            {features.map((item) => (
              <div className="feature-item" key={item.id}>
                <div className="icon-circle">{item.id}</div>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="newsletter">
        <h2>Stay Updated with Fresh Recipes</h2>
        <p>Subscribe to get the latest food inspiration in your inbox.</p>
        <div className="newsletter-box">
          <input type="email" placeholder="Enter your email" />
          <button>Subscribe</button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-brand">
          <h3>Tasty Bites</h3>
          <p>Bringing delicious recipes to your kitchen every day.</p>
        </div>

        <div className="footer-links">
          <div>
            <h4>Company</h4>
            <p>About</p>
            <p>Services</p>
            <p>Contact</p>
          </div>
          <div>
            <h4>Support</h4>
            <p>Help Center</p>
            <p>Privacy Policy</p>
            <p>Terms</p>
          </div>
          <div>
            <h4>Follow Us</h4>
            <p>Instagram</p>
            <p>Facebook</p>
            <p>YouTube</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home