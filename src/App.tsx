import { useState, useEffect, useRef } from "react";
import { Routes, Route, Link, useParams, useLocation } from "react-router-dom";
import LavendarImg from "./assets/images/Lavendar.jpg";
import YellowFlightImg from "./assets/images/YellowFlight.png";
import PurpleImg from "./assets/images/Purple.png";
import BeesWasImg from "./assets/images/BeesWax.jpg";
import CandleImg from "./assets/images/Candle.jpg";
import HoneySpoonImg from "./assets/images/HoneySpoon.jpg";
import BeeOnLedgeImg from "./assets/images/BeeOnLedge.png";

// Product data for mapping
const products = [
  {
    id: 1,
    name: "Product Name",
    description: "Honey 20oz",
    price: "$24.99",
    imageUrl: BeesWasImg,
  },
  {
    id: 2,
    name: "Product Name",
    description: "Lorem Ipsum",
    price: "$19.99",
    imageUrl: CandleImg,
  },
  {
    id: 3,
    name: "Premium Honey",
    description: "Wildflower Blend",
    price: "$34.99",
    imageUrl: HoneySpoonImg,
  },
];

// Content data for the history and process sections
const historyItems = [
  "Founded in 2018 by Sam Johnson, a third-generation beekeeper with over 20 years of experience in sustainable beekeeping practices.",
  "Started with just 10 hives in the Boise foothills, we've grown to manage over 200 hives across the Treasure Valley.",
  "Our commitment to organic, pesticide-free honey production has earned us recognition from local environmental organizations.",
];

const processItems = [
  "We use traditional beekeeping methods combined with modern sustainable practices to ensure the health of our bees and the quality of our honey.",
  "Each hive is carefully monitored throughout the year, with honey harvested only when it reaches optimal ripeness and flavor.",
];

// FAQ content data
const faqSections = [
  {
    title: "History of Sam's Honey",
    items: [
      "Donec auctor sodales aliquam. Suspendisse egestas ultrices lacinia",
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    ],
  },
  {
    title: "Our Process",
    items: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      "Donec auctor sodales aliquam. Suspendisse egestas ultrices lacinia",
    ],
  },
];

// Review data for mapping
const reviews = [
  {
    id: 1,
    name: "Sarah Johnson",
    rating: 5.0,
    title: "Amazing Quality Honey!",
    content:
      "This honey is absolutely incredible! The flavor is so rich and pure. I use it in my morning tea and it's perfect. The texture is smooth and it has that authentic taste you just can't find in store-bought honey.",
  },
  {
    id: 2,
    name: "Michael Chen",
    rating: 5.0,
    title: "Best Honey I've Ever Tried",
    content:
      "I've been buying honey for years and this is by far the best quality I've found. The beeswax candles are also amazing - they burn clean and smell wonderful. Highly recommend!",
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    rating: 5.0,
    title: "Perfect for Baking",
    content:
      "I use this honey in all my baking recipes and it makes such a difference! The flavor is so much better than regular honey. My family loves the taste and I love knowing it's locally sourced.",
  },
  {
    id: 4,
    name: "David Thompson",
    rating: 5.0,
    title: "Excellent Customer Service",
    content:
      "Not only is the honey fantastic, but the customer service is outstanding. They really care about their products and customers. The honey spoon is a great addition to my kitchen!",
  },
];

// Reviews page data
const reviewPageData = [
  {
    id: 1,
    name: "Jennifer Martinez",
    rating: 5.0,
    title: "Absolutely Amazing Honey!",
    content:
      "I've been a customer for over 2 years now and I can't imagine using any other honey. The quality is exceptional and the taste is unmatched. Perfect for my morning tea and baking projects.",
    date: "March 15, 2024",
  },
  {
    id: 2,
    name: "Robert Kim",
    rating: 5.0,
    title: "Best Local Honey I've Found",
    content:
      "As someone who's tried honey from all over the country, Sam's Bees consistently delivers the highest quality. The beeswax candles are also incredible - they burn so clean and smell wonderful.",
    date: "March 12, 2024",
  },
  {
    id: 3,
    name: "Amanda Foster",
    rating: 5.0,
    title: "Perfect for My Family",
    content:
      "My kids love the honey on their toast every morning. It's so much better than store-bought honey and I feel good knowing it's locally sourced and sustainably harvested.",
    date: "March 10, 2024",
  },
  {
    id: 4,
    name: "Carlos Rodriguez",
    rating: 5.0,
    title: "Outstanding Customer Service",
    content:
      "Not only is the honey fantastic, but the team at Sam's Bees is incredibly helpful and knowledgeable. They really care about their products and customers.",
    date: "March 8, 2024",
  },
  {
    id: 5,
    name: "Lisa Thompson",
    rating: 5.0,
    title: "Love the Honey Spoon!",
    content:
      "The honey spoon is such a clever addition to my kitchen. No more sticky messes! The honey itself is pure perfection - rich, smooth, and full of flavor.",
    date: "March 5, 2024",
  },
  {
    id: 6,
    name: "David Wilson",
    rating: 5.0,
    title: "Premium Quality at Fair Prices",
    content:
      "You get what you pay for, and Sam's Bees delivers premium quality honey at reasonable prices. The attention to detail in their packaging and presentation is impressive.",
    date: "March 3, 2024",
  },
];

function ProductPage() {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id || "1"));

  if (!product) {
    return (
      <div className="bg-[#fdf3e7] min-h-screen pt-32 md:pt-28 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[#77404b] mb-4">
            Product Not Found
          </h1>
          <Link to="/products" className="text-[#77404b] hover:underline">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#fdf3e7] min-h-screen pt-32 md:pt-28">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
            {/* Product Image */}
            <div className="flex justify-center lg:justify-start">
              <div className="w-full max-w-md lg:max-w-lg">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-auto rounded-lg shadow-lg"
                />
              </div>
            </div>

            {/* Product Details */}
            <div className="flex flex-col justify-center">
              <div className="bg-[#fff7edbd] rounded-[13px] backdrop-blur-[2.5px] p-6 md:p-8">
                <h1 className="font-extrabold italic text-[#77404b] text-3xl md:text-4xl lg:text-5xl mb-4">
                  {product.name}
                </h1>
                <p className="text-lg text-gray-700 mb-6">
                  {product.description}
                </p>
                <div className="text-3xl font-bold text-[#77404b] mb-8">
                  {product.price}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="bg-[#7c4a4a] hover:bg-[#6a3f47] text-yellow-50 font-black italic text-lg px-8 py-4 rounded-[9px] border-2 border-yellow-900 shadow-md transition-colors">
                    Add to Cart
                  </button>
                  <button className="bg-transparent border-2 border-[#7c4a4a] text-[#7c4a4a] hover:bg-[#7c4a4a] hover:text-yellow-50 font-black italic text-lg px-8 py-4 rounded-[9px] transition-colors">
                    Add to Wishlist
                  </button>
                </div>

                {/* Back to Products */}
                <div className="mt-8 pt-6 border-t border-[#ecb7b1]">
                  <Link
                    to="/products"
                    className="text-[#77404b] hover:text-[#592721] font-semibold transition-colors"
                  >
                    ← Back to Products
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Description Section */}
          <div className="bg-[#fff7edbd] rounded-[13px] backdrop-blur-[2.5px] p-6 md:p-8 mb-8">
            <h2 className="font-black text-[#592721] text-2xl md:text-3xl mb-6">
              Product Description
            </h2>
            <div className="prose prose-lg max-w-none text-gray-700">
              <p className="mb-4">
                Experience the pure, natural taste of our premium honey
                products. Each jar is carefully crafted using traditional
                methods passed down through generations of beekeepers.
              </p>
              <p className="mb-4">
                Our honey is sourced from local wildflowers and clover, ensuring
                a rich, complex flavor profile that captures the essence of the
                Pacific Northwest. Perfect for sweetening your morning tea,
                drizzling over yogurt, or adding to your favorite recipes.
              </p>
              <p>
                All our products are sustainably harvested and packaged with
                care to preserve their natural goodness and authentic taste.
              </p>
            </div>
          </div>

          {/* Reviews Section */}
          <div className="bg-[#fff7edbd] rounded-[13px] backdrop-blur-[2.5px] p-6 md:p-8">
            <h2 className="font-black text-[#592721] text-2xl md:text-3xl mb-6">
              Customer Reviews
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="bg-white rounded-lg border-2 border-[#ecb7b1] p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={`https://picsum.photos/48/48?random=${review.id}`}
                      alt={`${review.name}'s profile`}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-semibold text-[#592721] text-lg">
                        {review.name}
                      </div>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className="text-yellow-400 text-xl">
                            ★
                          </span>
                        ))}
                        <span className="text-[#592721] font-semibold ml-2">
                          {review.rating}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-gray-700">
                    <h3 className="font-semibold text-[#592721] mb-2">
                      {review.title}
                    </h3>
                    <p className="text-sm leading-relaxed">{review.content}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Products() {
  return (
    <div className="bg-[#fdf3e7] min-h-screen pt-32 md:pt-28 flex items-center">
      <div className="container mx-auto px-4 md:px-8 w-full">
        {/* Title Section - Desktop only */}
        <div className="hidden md:block w-full max-w-4xl mx-auto mb-8">
          <div className="bg-[#fff7edbd] rounded-[13px] shadow-[3px_4px_4px_#00000040] backdrop-blur-[2.5px] p-8">
            <div className="text-center">
              <h1 className="font-extrabold italic text-[#77404b] text-4xl md:text-5xl drop-shadow">
                Our Products
              </h1>
            </div>
          </div>
        </div>

        {/* Mobile Products List */}
        <div className="md:hidden space-y-4">
          {products.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="block"
            >
              <div className="bg-white rounded-lg shadow-md border-2 border-[#ecb7b1] overflow-hidden hover:shadow-2xl hover:scale-105 hover:border-[#7c4a4a] transition-all duration-300 transform">
                <div
                  className="w-full h-64 bg-gray-200 bg-cover bg-center border-b-4 border-[#592721]"
                  style={{
                    backgroundImage: product.imageUrl
                      ? `url(${product.imageUrl})`
                      : "none",
                  }}
                >
                  {!product.imageUrl && (
                    <div className="w-full h-full flex items-center justify-center text-gray-500">
                      Product Image
                    </div>
                  )}
                </div>

                <div className="p-4 bg-[#fff7ed]">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-lg text-black">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-2">
                      <button className="w-8 h-8 bg-red-400 rounded-full flex items-center justify-center text-white hover:bg-red-500 transition-colors">
                        ♥
                      </button>
                      <button className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center text-white hover:bg-blue-500 transition-colors">
                        🛒
                      </button>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-2">{product.description}</p>
                  <p className="font-bold text-lg text-black">
                    {product.price}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Desktop Products Grid */}
        <div className="hidden md:grid md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {products.map((product) => (
            <Link
              key={product.id}
              to={`/product/${product.id}`}
              className="block"
            >
              <div className="bg-white rounded-lg shadow-md border-2 border-[#ecb7b1] overflow-hidden hover:shadow-2xl hover:scale-105 hover:border-[#ecb7b1] hover:border-[#7c4a4a] transition-all duration-300 transform">
                <div
                  className="w-full h-80 bg-gray-200 bg-cover bg-center border-b-4 border-[#592721]"
                  style={{
                    backgroundImage: product.imageUrl
                      ? `url(${product.imageUrl})`
                      : "none",
                  }}
                >
                  {!product.imageUrl && (
                    <div className="w-full h-full flex items-center justify-center text-gray-500 text-lg">
                      Product Image
                    </div>
                  )}
                </div>

                <div className="p-6 bg-[#fff7ed]">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-xl text-black">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-2">
                      <button className="w-10 h-10 bg-red-400 rounded-full flex items-center justify-center text-white hover:bg-red-500 transition-colors">
                        ♥
                      </button>
                      <button className="w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center text-white hover:bg-blue-500 transition-colors">
                        🛒
                      </button>
                    </div>
                  </div>
                  <p className="text-gray-700 mb-3 text-lg">
                    {product.description}
                  </p>
                  <p className="font-bold text-xl text-black">
                    {product.price}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/products", label: "Products" },
    { to: "/about", label: "About Us" },
    { to: "/faq", label: "FAQ" },
    { to: "/reviews", label: "Reviews" },
    { to: "/contact", label: "Contact Us" },
  ];
  return (
    <nav className="fixed top-0 left-0 right-0 w-full flex items-center justify-between px-7 pt-6 pb-2 bg-[#7c4a4a] border-b-4 border-yellow-600 md:px-10 md:py-6 md:bg-[#7c4a4a] md:border-b-4 md:border-yellow-600 z-50 shadow-2xl">
      <Link to="/" className="relative group focus:outline-none">
        <span className="block font-bold text-[#ff9f00] text-[38.6px] leading-[26.9px]">
          SAM'S
        </span>
        <span className="block italic text-[#ff9f00] text-[21.3px] leading-[22.4px]">
          BEES
        </span>
      </Link>
      {/* Desktop menu */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`font-bold text-lg hover:text-yellow-300 hover:scale-110 transition-all duration-200 transform px-4 py-3 rounded-lg ${
              location.pathname === link.to 
                ? "text-yellow-300 bg-[#6a3f47] shadow-lg" 
                : "text-yellow-50 hover:bg-[#6a3f47]"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>
      {/* Mobile icons and menu button */}
      <div className="flex items-center gap-4 md:hidden">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="w-8 h-8 flex items-center justify-center focus:outline-none"
        >
          {/* Hamburger icon */}
          <span className="block w-6 h-1 bg-yellow-400 mb-1 rounded"></span>
          <span className="block w-6 h-1 bg-yellow-400 mb-1 rounded"></span>
          <span className="block w-6 h-1 bg-yellow-400 rounded"></span>
        </button>
      </div>
      {/* Mobile menu dropdown */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#7c4a4a] flex flex-col items-center py-4 gap-4 md:hidden z-30 shadow-2xl border-t-2 border-yellow-600">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`font-bold text-xl hover:text-yellow-300 hover:scale-105 transition-all duration-200 transform px-6 py-3 rounded-lg ${
                location.pathname === link.to 
                  ? "text-yellow-300 bg-[#6a3f47] shadow-lg" 
                  : "text-yellow-50 hover:bg-[#6a3f47]"
              }`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}

function Homepage() {
  const whatWeDoItems = [
    "Donec auctor sodales aliquam. Suspendisse egestas ultrices lacinia",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  ];

  return (
    <div className="relative w-full min-h-screen bg-[#fdf3e7] pt-24 md:pt-20 overflow-hidden flex items-center">
      {/* Mobile full background image */}
      <img
        className="absolute w-full h-full object-cover md:hidden z-0"
        alt="Bee on honeycomb"
        src={LavendarImg}
      />
      {/* Desktop right-side image */}
      <div className="hidden md:block absolute right-0 top-0 w-1/2 h-full z-0">
        <img
          className="w-full h-full object-cover"
          alt="Close-up of a bee on a yellow flower"
          src={LavendarImg}
        />
      </div>
      {/* Main content */}
      <div className="relative z-10 w-full flex flex-col items-center justify-center md:w-1/2 md:items-start md:justify-center md:px-16 lg:px-24">
        <div className="w-full max-w-md md:max-w-full flex flex-col gap-10 items-center md:items-start">
          {/* Hero Card */}
          <div className="w-full bg-[#fff7edbd] rounded-[13px] shadow-md backdrop-blur-[2.5px] border-none p-6 md:p-8 md:shadow-[3px_4px_4px_#00000040]">
            <span className="block font-extrabold italic text-[#7c4a4a] text-2xl md:text-4xl lg:text-5xl leading-tight drop-shadow">
              Make A Difference
            </span>
            <span className="block font-black text-[#7c4a4a] text-3xl md:text-5xl lg:text-6xl leading-tight drop-shadow">
              Save the Bees!
            </span>
          </div>
          {/* What We Do Card */}
          <div className="w-full bg-[#fff7edbd] rounded-[13px] shadow-md backdrop-blur-[2.5px] border-none p-6 md:p-8 md:shadow-[3px_4px_4px_#00000040]">
            <h2 className="font-black text-[#7c4a4a] text-lg md:text-xl mb-4">
              What we do
            </h2>
            <ul className="space-y-3">
              {whatWeDoItems.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 font-black italic text-[#7c4a4a] text-base md:text-lg"
                >
                  <span className="inline-block min-w-[6px] h-[6px] mt-3 rounded-full bg-[#7c4a4a] flex-shrink-0"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
                      {/* CTA Buttons */}
            <div className="flex items-center justify-center gap-6 w-full md:justify-start">
              <Link to="/products" className="h-auto bg-[#7c4a4a] rounded-[12px] border-3 border-solid border-yellow-900 shadow-xl p-5 font-black italic text-yellow-50 text-xl md:text-2xl leading-tight hover:bg-[#6a3f47] hover:scale-110 hover:shadow-2xl hover:border-yellow-700 transition-all duration-300 transform">
                Buy Now
              </Link>
              <Link to="/about" className="h-auto bg-[#7c4a4a] rounded-[12px] border-3 border-solid border-yellow-900 shadow-xl p-5 font-black italic text-yellow-50 text-xl md:text-2xl leading-tight hover:bg-[#6a3f47] hover:scale-110 hover:shadow-2xl hover:border-yellow-700 transition-all duration-300 transform">
                Learn More
              </Link>
            </div>
        </div>
      </div>
    </div>
  );
}

function About() {
  return (
    <div className="relative w-full min-h-screen bg-[#fdf3e7] pt-24 md:pt-20 overflow-hidden flex items-center">
      {/* Mobile full background image */}
      <img
        className="absolute w-full h-full object-cover md:hidden z-0"
        alt="Yellow Flight"
        src={YellowFlightImg}
      />
      {/* Desktop right-side image */}
      <div className="hidden md:block absolute right-0 top-0 w-1/2 h-full z-0">
        <img
          className="w-full h-full object-cover"
          alt="Yellow Flight"
          src={YellowFlightImg}
        />
      </div>
      {/* Main content */}
      <div className="relative z-10 w-full flex flex-col items-center justify-center md:w-1/2 md:items-start md:justify-center md:px-16 lg:px-24">
        <div className="w-full max-w-md md:max-w-full flex flex-col gap-10 items-center md:items-start">
          {/* Pure Local Honey Card */}
          <div className="w-full bg-[#fff7edbd] rounded-[13px] shadow-md backdrop-blur-[2.5px] border-none p-6 md:p-8 md:shadow-[3px_4px_4px_#00000040]">
            <div className="flex items-center justify-center gap-3 px-2 py-2 relative w-full">
              <div className="relative flex-1 text-shadow-md font-normal italic text-[#77404b] text-2xl md:text-3xl lg:text-4xl tracking-[0] leading-tight">
                Pure Local Honey
              </div>
            </div>
          </div>

          {/* History and Process Card */}
          <div className="w-full bg-[#fff7edbd] rounded-[13px] shadow-md backdrop-blur-[2.5px] border-none p-6 md:p-8 md:shadow-[3px_4px_4px_#00000040]">
            <div className="flex flex-col gap-4">
              <div className="relative self-stretch font-black text-[#592721] text-lg md:text-xl mb-2">
                History of Sam's Honey
              </div>

              {historyItems.map((item, index) => (
                <div
                  key={`history-${index}`}
                  className="flex items-start gap-3"
                >
                  <span className="text-[#592721] text-lg mt-1 flex-shrink-0">
                    •
                  </span>
                  <div className="relative self-stretch font-black italic text-[#592721] text-base md:text-lg tracking-[0] leading-[normal]">
                    {item}
                  </div>
                </div>
              ))}

              <div className="relative self-stretch mt-6 font-black text-[#592721] text-lg md:text-xl mb-2">
                Our Process
              </div>

              {processItems.map((item, index) => (
                <div
                  key={`process-${index}`}
                  className="flex items-start gap-3"
                >
                  <span className="text-[#592721] text-lg mt-1 flex-shrink-0">
                    •
                  </span>
                  <div className="relative self-stretch font-black italic text-[#592721] text-base md:text-lg tracking-[0] leading-[normal]">
                    {item}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* See Our Products Card */}
          <div className="w-full bg-[#fff7edbd] rounded-[13px] shadow-md backdrop-blur-[2.5px] border-none p-6 md:p-8 md:shadow-[3px_4px_4px_#00000040] text-center">
            <h2 className="font-black text-[#592721] text-lg md:text-xl mb-4">
              Ready to Experience Our Honey?
            </h2>
            <p className="text-gray-700 mb-6 text-sm md:text-base">
              Discover our premium selection of locally sourced honey products, from pure wildflower honey to handcrafted beeswax candles and convenient honey spoons.
            </p>
            <Link
              to="/products"
              className="inline-block bg-[#7c4a4a] hover:bg-[#6a3f47] text-yellow-50 font-black italic text-base md:text-lg px-6 py-3 rounded-[9px] border-2 border-yellow-900 shadow-md transition-colors"
            >
              See Our Products
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function FAQ() {
  return (
    <div className="relative w-full min-h-screen bg-[#fdf3e7] pt-24 md:pt-20 overflow-hidden flex items-center">
      {/* Mobile full background image */}
      <img
        className="absolute w-full h-full object-cover md:hidden z-0"
        alt="Purple background"
        src={PurpleImg}
      />
      {/* Desktop right-side image */}
      <div className="hidden md:block absolute right-0 top-0 w-1/2 h-full z-0">
        <img
          className="w-full h-full object-cover"
          alt="Purple background"
          src={PurpleImg}
        />
      </div>
      {/* Main content */}
      <div className="relative z-10 w-full flex flex-col items-center justify-center md:w-1/2 md:items-start md:justify-center md:px-16 lg:px-24">
        <div className="w-full max-w-md md:max-w-full flex flex-col gap-10 items-center md:items-start">
          {/* FAQ Title Card */}
          <div className="w-full bg-[#fff7edbd] rounded-[13px] shadow-md backdrop-blur-[2.5px] border-none p-6 md:p-8 md:shadow-[3px_4px_4px_#00000040]">
            <div className="flex items-center justify-center">
              <h1 className="text-shadow-md font-extrabold italic text-[#77404b] text-3xl md:text-4xl lg:text-5xl tracking-[0] leading-tight">
                FAQ
              </h1>
            </div>
          </div>

          {/* FAQ Content Card */}
          <div className="w-full bg-[#fff7edbd] rounded-[13px] shadow-md backdrop-blur-[2.5px] border-none p-6 md:p-8 md:shadow-[3px_4px_4px_#00000040]">
            <div className="flex flex-col gap-6">
              {faqSections.map((section, sectionIndex) => (
                <div
                  key={`section-${sectionIndex}`}
                  className="flex flex-col gap-3"
                >
                  <h2 className="font-black text-[#592721] text-lg md:text-xl mb-2">
                    {section.title}
                  </h2>
                  <ul className="flex flex-col gap-3">
                    {section.items.map((item, itemIndex) => (
                      <li
                        key={`item-${sectionIndex}-${itemIndex}`}
                        className="font-black italic text-[#592721] text-base md:text-lg tracking-[0] leading-normal flex items-start"
                      >
                        <span className="mr-3 mt-1 flex-shrink-0">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Reviews() {
  return (
    <div className="relative w-full min-h-screen bg-[#fdf3e7] pt-24 md:pt-20 overflow-hidden flex items-center">
      {/* Mobile full background image */}
      <img
        className="absolute w-full h-full object-cover md:hidden z-0"
        alt="Bee on ledge background"
        src={BeeOnLedgeImg}
      />
      {/* Desktop right-side image */}
      <div className="hidden md:block absolute right-0 top-0 w-1/2 h-full z-0">
        <img
          className="w-full h-full object-cover"
          alt="Bee on ledge background"
          src={BeeOnLedgeImg}
        />
      </div>
      {/* Main content */}
      <div className="relative z-10 w-full flex flex-col items-center justify-center md:w-1/2 md:items-start md:justify-center md:px-16 lg:px-24">
        <div className="w-full max-w-md md:max-w-full flex flex-col gap-10 items-center md:items-start">
          {/* Reviews Title Card */}
          <div className="w-full bg-[#fff7edbd] rounded-[13px] backdrop-blur-[2.5px] border-none p-6 md:p-8 mb-6">
            <div className="flex items-center justify-center">
              <h1 className="font-extrabold italic text-[#77404b] text-3xl md:text-4xl lg:text-5xl tracking-[0] leading-tight">
                Customer Reviews
              </h1>
            </div>
          </div>

          {/* Reviews Content */}
          <div className="w-full bg-[#fff7edbd] rounded-[13px] backdrop-blur-[2.5px] border-none p-6 md:p-8 max-h-96 md:max-h-[500px] overflow-y-auto">
            <div className="space-y-6">
              {reviewPageData.map((review) => (
                <div
                  key={review.id}
                  className="bg-white rounded-lg border-2 border-[#ecb7b1] p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={`https://picsum.photos/48/48?random=${review.id}`}
                      alt={`${review.name}'s profile`}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="font-semibold text-[#592721] text-lg">
                        {review.name}
                      </div>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className="text-yellow-400 text-lg">
                            ★
                          </span>
                        ))}
                        <span className="text-[#592721] font-semibold ml-2 text-base">
                          {review.rating}
                        </span>
                      </div>
                    </div>
                    <div className="text-sm text-gray-500">{review.date}</div>
                  </div>
                  <div className="text-gray-700">
                    <h3 className="font-semibold text-[#592721] mb-3 text-lg">
                      {review.title}
                    </h3>
                    <p className="text-base leading-relaxed">
                      {review.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <div className="w-full bg-[#fff7edbd] rounded-[13px] backdrop-blur-[2.5px] border-none p-6 md:p-8 text-center">
            <h2 className="font-black text-[#592721] text-lg md:text-xl mb-4">
              Share Your Experience
            </h2>
            <p className="text-gray-700 mb-6 text-sm md:text-base">
              Love our honey products? We'd love to hear from you! Your reviews
              help other customers discover the amazing taste of locally sourced
              honey.
            </p>
            <Link
              to="/contact"
              className="inline-block bg-[#7c4a4a] hover:bg-[#6a3f47] text-yellow-50 font-black italic text-base md:text-lg px-6 py-3 rounded-[9px] border-2 border-yellow-900 shadow-md transition-colors"
            >
              Write a Review
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // This would normally send the form data to a server
    alert("Thank you for your message! We will get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="bg-[#fdf3e7] min-h-screen pt-32 md:pt-28">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Contact Title */}
          <div className="text-center mb-8">
            <h1 className="font-extrabold italic text-[#77404b] text-4xl md:text-5xl mb-4">
              Contact Us
            </h1>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Have questions about our honey products? We'd love to hear from
              you! Send us a message and we'll respond as soon as possible.
            </p>
          </div>

          {/* Contact Form */}
          <div className="bg-[#fff7edbd] rounded-[13px] backdrop-blur-[2.5px] p-6 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name and Email Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block font-semibold text-[#592721] text-lg mb-2"
                  >
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border-2 border-[#ecb7b1] rounded-lg bg-white focus:border-[#77404b] focus:outline-none transition-colors"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block font-semibold text-[#592721] text-lg mb-2"
                  >
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border-2 border-[#ecb7b1] rounded-lg bg-white focus:border-[#77404b] focus:outline-none transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="subject"
                  className="block font-semibold text-[#592721] text-lg mb-2"
                >
                  Subject *
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border-2 border-[#ecb7b1] rounded-lg bg-white focus:border-[#77404b] focus:outline-none transition-colors"
                  placeholder="What is this about?"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block font-semibold text-[#592721] text-lg mb-2"
                >
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border-2 border-[#ecb7b1] rounded-lg bg-white focus:border-[#77404b] focus:outline-none transition-colors resize-vertical"
                  placeholder="Tell us more about your inquiry..."
                />
              </div>

              {/* Submit Button */}
              <div className="text-center">
                <button
                  type="submit"
                  className="bg-[#7c4a4a] hover:bg-[#6a3f47] text-yellow-50 font-black italic text-lg md:text-xl px-8 py-4 rounded-[9px] border-2 border-yellow-900 shadow-md transition-colors"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>

          {/* Contact Information */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#fff7edbd] rounded-[13px] backdrop-blur-[2.5px] p-6 text-center">
              <div className="text-3xl mb-3">📍</div>
              <h3 className="font-bold text-[#592721] text-lg mb-2">Address</h3>
              <p className="text-gray-700">
                123 Honey Lane
                <br />
                Boise, ID 83702
              </p>
            </div>
            <div className="bg-[#fff7edbd] rounded-[13px] backdrop-blur-[2.5px] p-6 text-center">
              <div className="text-3xl mb-3">📧</div>
              <h3 className="font-bold text-[#592721] text-lg mb-2">Email</h3>
              <p className="text-gray-700">info@samsbees.com</p>
            </div>
            <div className="bg-[#fff7edbd] rounded-[13px] backdrop-blur-[2.5px] p-6 text-center">
              <div className="text-3xl mb-3">📞</div>
              <h3 className="font-bold text-[#592721] text-lg mb-2">Phone</h3>
              <p className="text-gray-700">(555) 123-4567</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const location = useLocation();
  const [currentPage, setCurrentPage] = useState(location.pathname);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isGoingBack, setIsGoingBack] = useState(false);
  const previousPageRef = useRef(location.pathname);
  const pageHistoryRef = useRef<string[]>([]);
  
  useEffect(() => {
    if (location.pathname !== currentPage) {
      // Determine if this is a back navigation
      // Check if we're going from a specific product back to products list
      const isProductToProducts = currentPage.startsWith('/product/') && location.pathname === '/products';
      // Check if we're going from products list to a specific product (forward)
      const isProductsToProduct = currentPage === '/products' && location.pathname.startsWith('/product/');
      
      // For dynamic routes, treat as forward navigation unless explicitly going back to parent
      const isBackward = isProductToProducts;
      
      setIsGoingBack(isBackward);
      setIsTransitioning(true);
      
      const timer = setTimeout(() => {
        setCurrentPage(location.pathname);
        setIsTransitioning(false);
        setIsGoingBack(false);
      }, 350); // Match animation duration
      
      return () => clearTimeout(timer);
    }
    
    previousPageRef.current = location.pathname;
  }, [location.pathname, currentPage]);
  
  return (
    <div className="min-h-screen w-full bg-[#fdf3e7] relative overflow-hidden">
      <Navbar />
      <main className="w-full">
        {/* Background page (target page when going back, current page when going forward) */}
        <div className={`absolute inset-0 ${isTransitioning ? 'z-10' : 'z-20'}`}>
          <Routes location={{ pathname: isTransitioning && isGoingBack ? location.pathname : currentPage }}>
            <Route path="/" element={<Homepage />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product/:id" element={<ProductPage />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>
        
        {/* New page (slides over current page) */}
        {isTransitioning && !isGoingBack && (
          <div className="absolute inset-0 z-30 animate-slide-in">
            <Routes location={location}>
              <Route path="/" element={<Homepage />} />
              <Route path="/about" element={<About />} />
              <Route path="/products" element={<Products />} />
              <Route path="/product/:id" element={<ProductPage />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/reviews" element={<Reviews />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </div>
        )}
        
        {/* Current page slides out when going back */}
        {isTransitioning && isGoingBack && (
          <div className="absolute inset-0 z-30 animate-slide-out">
            <Routes location={{ pathname: currentPage }}>
              <Route path="/" element={<Homepage />} />
              <Route path="/about" element={<About />} />
              <Route path="/products" element={<Products />} />
              <Route path="/product/:id" element={<ProductPage />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/reviews" element={<Reviews />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
