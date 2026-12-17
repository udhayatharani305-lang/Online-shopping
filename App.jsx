import React, { useState } from "react";
import "./App.css";

function App() {
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const categories = [
    {
      id: 1,
      name: "Women's Dress",
      image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500",
      products: [
        { id: 1, name: "Floral Dress", price: 799, image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500" },
        { id: 2, name: "Party Wear Dress", price: 999, image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=500" },
        { id: 3, name: "Casual Dress", price: 699, image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500" },
        { id: 4, name: "Long Dress", price: 1199, image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500" },
        { id: 5, name: "Summer Dress", price: 899, image: "https://images.unsplash.com/photo-1551232864-3f0890e580d9?w=500" },
        { id: 6, name: "Stylish Dress", price: 1099, image: "https://images.unsplash.com/photo-1566206091558-7f218b696731?w=500" },
      ],
    },
    {
      id: 2,
      name: "Men's Shirt",
      image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=500",
      products: [
        { id: 7, name: "Casual Shirt", price: 599, image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=500" },
        { id: 8, name: "Formal Shirt", price: 799, image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=500" },
        { id: 9, name: "Printed Shirt", price: 699, image: "https://images.bewakoof.com/original/men-s-yellow-purple-abstract-printed-slim-fit-shirt-542480-1663236212-1.jpg" },
        { id: 10, name: "Cotton Shirt", price: 649, image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500" },
        { id: 11, name: "Party Wear Shirt", price: 899, image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=500" },
        { id: 12, name: "Checked Shirt", price: 749, image: "https://static-01.daraz.com.bd/p/a6d3c2f1785b4d71046c5bf900df0eda.jpg" },
      ],
    },
    {
      id: 3,
      name: "Handbag",
      image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500",
      products: [
        { id: 13, name: "Ladies Handbag", price: 999, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500" },
        { id: 14, name: "Leather Bag", price: 1299, image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500" },
        { id: 15, name: "Stylish Bag", price: 899, image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=500" },
        { id: 16, name: "Shoulder Bag", price: 1099, image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=500" },
        { id: 17, name: "Mini Handbag", price: 799, image: "https://images.unsplash.com/photo-1575032617751-6ddec2089882?w=500" },
        { id: 18, name: "Fashion Bag", price: 1199, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500" },
      ],
    },
    {
      id: 4,
      name: "Shoes",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
      products: [
        { id: 19, name: "Sports Shoes", price: 1299, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
        { id: 20, name: "Running Shoes", price: 1499, image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=500" },
        { id: 21, name: "Casual Shoes", price: 999, image: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?w=500" },
        { id: 22, name: "Sneakers", price: 1599, image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500" },
        { id: 23, name: "Walking Shoes", price: 1199, image: "https://images.unsplash.com/photo-1539185441755-769473a23570?w=500" },
        { id: 24, name: "Fashion Shoes", price: 1399, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500" },
      ],
    },
    {
      id: 5,
      name: "Wrist Watch",
      image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500",
      products: [
        { id: 25, name: "Classic Watch", price: 1499, image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=500" },
        { id: 26, name: "Digital Watch", price: 999, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
        { id: 27, name: "Luxury Watch", price: 1999, image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500" },
        { id: 28, name: "Stylish Watch", price: 1299, image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500" },
        { id: 29, name: "Men's Watch", price: 1799, image: "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=500" },
        { id: 30, name: "Women's Watch", price: 1599, image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=500" },
      ],
    },
    {
      id: 6,
      name: "Sunglasses",
      image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500",
      products: [
        { id: 31, name: "Black Sunglasses", price: 499, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500" },
        { id: 32, name: "Classic Sunglasses", price: 599, image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500" },
        { id: 33, name: "Fashion Sunglasses", price: 699, image: "https://images.unsplash.com/photo-1508296695146-257a814070b4?w=500" },
        { id: 34, name: "Round Sunglasses", price: 549, image: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=500" },
        { id: 35, name: "Stylish Sunglasses", price: 799, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500" },
        { id: 36, name: "Premium Sunglasses", price: 899, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500" },
      ],
    },
  ];

  const filteredProducts = selectedCategory
    ? selectedCategory.products.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
      )
    : [];

  return (
    <div className="app">

      <nav className="navbar">
        <h2>Udhaya Shopping</h2>

        <div className="nav-links">
          <a href="#home" onClick={() => setSelectedCategory(null)}>Home</a>
          <a href="#products" onClick={() => setSelectedCategory(null)}>Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="cart">
          🛒 Cart: {cart}
        </div>
      </nav>

      <section className="hero" id="home">
        <h1>Welcome to Udhaya Shopping</h1>
        <p>Discover your favourite products at great prices.</p>
      </section>

      <section className="product-section" id="products">

        {!selectedCategory ? (
          <>
            <h2>Shop By Category</h2>

            <div className="products">
              {categories.map((category) => (
                <div
                  className="card"
                  key={category.id}
                  onClick={() => {
                    setSelectedCategory(category);
                    setSearch("");
                  }}
                  style={{ cursor: "pointer" }}
                >
                  <img src={category.image} alt={category.name} />
                  <h3>{category.name}</h3>
                  <button>View Products</button>
                </div>
              ))}
            </div>
          </>
        ) : (
          <>
            <button
              className="back-button"
              onClick={() => {
                setSelectedCategory(null);
                setSearch("");
              }}
            >
              ← Back to Categories
            </button>

            <h2>{selectedCategory.name}</h2>

            <input
              type="text"
              className="search-box"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <div className="products">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <div className="card" key={product.id}>
                    <img src={product.image} alt={product.name} />
                    <h3>{product.name}</h3>
                    <p className="price">₹{product.price}</p>
                    <button onClick={() => setCart(cart + 1)}>
                      Add to Cart
                    </button>
                  </div>
                ))
              ) : (
                <p className="no-products">No products found!</p>
              )}
            </div>
          </>
        )}

      </section>

      <section className="about" id="about">
        <h2>About Us</h2>
        <p>
          Welcome to Udhaya Shopping. We offer a variety of products
          with a simple and enjoyable shopping experience.
        </p>
      </section>

      <section className="contact" id="contact">
        <h2>Contact Us</h2>
        <p>Phone: 7010393522</p>
        <p>Email: udhayashopping@gmail.com</p>
        <p>Thank you for visiting our website!</p>
      </section>

      <footer>
        <p>© 2026 Udhaya Shopping. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;