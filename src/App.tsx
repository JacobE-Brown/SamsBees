import { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import LavendarImg from './assets/images/Lavendar.jpg'

// Product data for mapping
const products = [
  {
    id: 1,
    name: "Product Name",
    description: "Honey 20oz",
    price: "$24.99",
    imageUrl: "", // Add your product image src here
  },
  {
    id: 2,
    name: "Product Name",
    description: "Lorem Ipsum",
    price: "$19.99",
    imageUrl: "", // Add your product image src here
  },
  {
    id: 3,
    name: "Premium Honey",
    description: "Wildflower Blend",
    price: "$34.99",
    imageUrl: "", // Add your product image src here
  },
  {
    id: 4,
    name: "Organic Honey",
    description: "Pure & Natural",
    price: "$29.99",
    imageUrl: "", // Add your product image src here
  },
];

function Products() {
  return (
    <div className="bg-[#fdf3e7] min-h-screen pt-24 md:pt-20">
      <div className="container mx-auto px-4 md:px-8">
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
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md border-2 border-[#ecb7b1] overflow-hidden"
            >
              <div
                className="w-full h-64 bg-gray-200 bg-cover bg-center border-b-4 border-[#592721]"
                style={{ backgroundImage: product.imageUrl ? `url(${product.imageUrl})` : 'none' }}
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
                    <button className="w-8 h-8 bg-red-400 rounded-full flex items-center justify-center text-white hover:bg-red-500 transition-colors">♥</button>
                    <button className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center text-white hover:bg-blue-500 transition-colors">🛒</button>
                  </div>
                </div>
                <p className="text-gray-700 mb-2">{product.description}</p>
                <p className="font-bold text-lg text-black">{product.price}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Products Grid */}
        <div className="hidden md:grid md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md border-2 border-[#ecb7b1] overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div
                className="w-full h-80 bg-gray-200 bg-cover bg-center border-b-4 border-[#592721]"
                style={{ backgroundImage: product.imageUrl ? `url(${product.imageUrl})` : 'none' }}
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
                    <button className="w-10 h-10 bg-red-400 rounded-full flex items-center justify-center text-white hover:bg-red-500 transition-colors">♥</button>
                    <button className="w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center text-white hover:bg-blue-500 transition-colors">🛒</button>
                  </div>
                </div>
                <p className="text-gray-700 mb-3 text-lg">{product.description}</p>
                <p className="font-bold text-xl text-black">{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navLinks = [
    { to: '/products', label: 'Products' },
    { to: '/about', label: 'About Us' },
    { to: '/faq', label: 'FAQ' },
    { to: '/reviews', label: 'Reviews' },
    { to: '/contact', label: 'Contact Us' },
  ];
  return (
    <nav className="fixed top-0 left-0 right-0 w-full flex items-center justify-between px-7 pt-6 pb-2 bg-[#7c4a4a] border-b-4 border-yellow-600 md:px-10 md:py-6 md:bg-[#7c4a4a] md:border-b-4 md:border-yellow-600 z-50 shadow-lg">
      <Link to="/" className="relative group focus:outline-none">
        <span className="block font-bold text-[#ff9f00] text-[38.6px] leading-[26.9px]">SAM'S</span>
        <span className="block italic text-[#ff9f00] text-[21.3px] leading-[22.4px]">BEES</span>
      </Link>
      {/* Desktop menu */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map(link => (
          <Link key={link.to} to={link.to} className="text-yellow-50 font-semibold hover:text-yellow-300 transition-colors">{link.label}</Link>
        ))}
      </div>
      {/* Mobile icons and menu button */}
      <div className="flex items-center gap-4 md:hidden">
        <button onClick={() => setMenuOpen(!menuOpen)} className="w-8 h-8 flex items-center justify-center focus:outline-none">
          {/* Hamburger icon */}
          <span className="block w-6 h-1 bg-yellow-400 mb-1 rounded"></span>
          <span className="block w-6 h-1 bg-yellow-400 mb-1 rounded"></span>
          <span className="block w-6 h-1 bg-yellow-400 rounded"></span>
        </button>
      </div>
      {/* Mobile menu dropdown */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#7c4a4a] flex flex-col items-center py-4 gap-4 md:hidden z-30 shadow-lg">
          {navLinks.map(link => (
            <Link key={link.to} to={link.to} className="text-yellow-50 font-semibold text-lg" onClick={() => setMenuOpen(false)}>{link.label}</Link>
          ))}
        </div>
      )}
    </nav>
  )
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
            <span className="block font-extrabold italic text-[#7c4a4a] text-2xl md:text-4xl lg:text-5xl leading-tight drop-shadow">Make A Difference</span>
            <span className="block font-black text-[#7c4a4a] text-3xl md:text-5xl lg:text-6xl leading-tight drop-shadow">Save the Bees!</span>
          </div>
          {/* What We Do Card */}
          <div className="w-full bg-[#fff7edbd] rounded-[13px] shadow-md backdrop-blur-[2.5px] border-none p-6 md:p-8 md:shadow-[3px_4px_4px_#00000040]">
            <h2 className="font-black text-[#7c4a4a] text-lg md:text-xl mb-4">What we do</h2>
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
            <button className="h-auto bg-[#7c4a4a] rounded-[9px] border-2 border-solid border-yellow-900 shadow-md p-4 font-black italic text-yellow-50 text-lg md:text-xl leading-tight hover:bg-[#6a3f47] transition-colors">Buy Now</button>
            <button className="h-auto bg-[#7c4a4a] rounded-[9px] border-2 border-solid border-yellow-900 shadow-md p-4 font-black italic text-yellow-50 text-lg md:text-xl leading-tight hover:bg-[#6a3f47] transition-colors">Learn More</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function About() {
  return (
    <div className='w-full min-h-screen flex flex-col justify-center items-center bg-[#fdf3e7] pt-24 md:pt-20'>
      <div className="container mx-auto px-4 text-center">
        <h1 className='font-bold text-3xl md:text-4xl mb-4 text-[#7c4a4a]'>About Page</h1>
        <p className="text-lg text-gray-700">This is a sample About page using React Router.</p>
      </div>
    </div>
  )
}

function App() {
  return (
    <div className="min-h-screen w-full bg-[#fdf3e7]">
      <Navbar />
      <main className="w-full">
        <Routes>
          <Route path='/' element={<Homepage />} />
          <Route path='/about' element={<About />} />
          <Route path='/products' element={<Products />} />
          <Route path='/faq' element={<div className="w-full min-h-screen flex flex-col justify-center items-center bg-[#fdf3e7] pt-24 md:pt-20"><div className="container mx-auto px-4 text-center"><h1 className="font-bold text-3xl md:text-4xl mb-4 text-[#7c4a4a]">FAQ Page</h1><p className="text-lg text-gray-700">Coming soon...</p></div></div>} />
          <Route path='/reviews' element={<div className="w-full min-h-screen flex flex-col justify-center items-center bg-[#fdf3e7] pt-24 md:pt-20"><div className="container mx-auto px-4 text-center"><h1 className="font-bold text-3xl md:text-4xl mb-4 text-[#7c4a4a]">Reviews Page</h1><p className="text-lg text-gray-700">Coming soon...</p></div></div>} />
          <Route path='/contact' element={<div className="w-full min-h-screen flex flex-col justify-center items-center bg-[#fdf3e7] pt-24 md:pt-20"><div className="container mx-auto px-4 text-center"><h1 className="font-bold text-3xl md:text-4xl mb-4 text-[#7c4a4a]">Contact Us</h1><p className="text-lg text-gray-700">Coming soon...</p></div></div>} />
        </Routes>
      </main>
    </div>
  )
}

export default App
