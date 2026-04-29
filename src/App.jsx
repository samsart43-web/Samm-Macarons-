import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone, ShoppingCart, ArrowRight } from 'lucide-react';

const App = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
    }
  };

  const products = [
    { name: "Raspberry Bliss", price: "₹850", img: "/pink-raspberry.png", desc: "Box of 6" },
    { name: "Velvet Lavender", price: "₹950", img: "/purple-macarons.png", desc: "Box of 6" },
    { name: "Midnight Blueberry", price: "₹850", img: "/pink-blueberry.png", desc: "Box of 6" }
  ];

  return (
    <div className="min-h-screen bg-[#FFF9FB] font-montserrat text-[#2D1B24] overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-[#FFF9FB]/80 backdrop-blur-xl border-b border-deepMagenta/5 px-6 md:px-20 py-5 flex justify-between items-center transition-all duration-300">
        <div className="flex items-center space-x-3 group cursor-pointer">
          <div className="w-10 h-10 rounded-xl bg-deepMagenta flex items-center justify-center text-[10px] text-white font-bold shadow-lg shadow-deepMagenta/20 group-hover:rotate-12 transition-transform duration-500">SAMM</div>
          <span className="text-2xl font-playfair font-black text-deepMagenta tracking-tight">SAMM</span>
        </div>
        <div className="hidden md:flex items-center space-x-10 text-[11px] uppercase tracking-[0.2em] font-bold text-[#5E4B56]">
          <a href="#" className="hover:text-deepMagenta transition-all relative group">
            Home
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-deepMagenta transition-all group-hover:w-full"></span>
          </a>
          <a href="#menu" className="hover:text-deepMagenta transition-all relative group">
            Collections
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-deepMagenta transition-all group-hover:w-full"></span>
          </a>
          <a href="#about" className="hover:text-deepMagenta transition-all relative group">
            Our Story
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-deepMagenta transition-all group-hover:w-full"></span>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center px-6 md:px-20 pt-10 overflow-hidden">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-deepMagenta/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-mauve/10 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-20 items-start z-10 -translate-y-20">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="text-left space-y-10"
          >
            <div className="space-y-4">
              <motion.span variants={itemVariants} className="inline-block text-deepMagenta font-bold text-[12px] uppercase tracking-[0.4em] bg-deepMagenta/10 px-4 py-2 rounded-full">
                Est. 2026 • Artisanal Patisserie
              </motion.span>
              <motion.h1 variants={itemVariants} className="text-6xl md:text-8xl font-playfair font-black text-[#2D1B24] leading-[1.1]">
                Samm <br /> 
                <span className="text-deepMagenta italic">Medley</span>
              </motion.h1>
            </div>
            
            <motion.p variants={itemVariants} className="text-[#5E4B56] max-w-md text-lg leading-relaxed font-medium">
              We translate the delicate heritage of Parisian baking into contemporary Indian masterpieces. Every bite is a calculated balance of texture and soul.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-wrap gap-6 pt-4">
              <button className="group relative bg-deepMagenta text-white px-12 py-5 rounded-full text-[12px] font-black uppercase tracking-[0.2em] shadow-2xl shadow-deepMagenta/30 hover:-translate-y-1 active:translate-y-0 transition-all duration-300">
                Explore the Collection
              </button>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-center items-center"
          >
          </motion.div>
        </div>
      </section>

      {/* Pricing/Menu Section */}
      <section id="menu" className="py-40 px-6 md:px-20">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-24 space-y-6"
          >
            <h2 className="text-5xl md:text-6xl font-playfair text-[#2D1B24] font-black">Signature Boxes</h2>
            <p className="text-[#5E4B56] max-w-xl mx-auto text-lg font-medium">Hand-picked selections of our most celebrated creations, delivered in bespoke packaging across Mumbai.</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-32 relative group"
          >
            <div className="relative w-full h-80 md:h-[400px] flex items-center justify-center px-4">
              <img 
                src="/showcase-row.png" 
                alt="Macaroon Palette" 
                className="w-full h-full object-contain scale-[1.2] group-hover:scale-[1.25] transition-transform duration-1000 drop-shadow-xl"
              />
            </div>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {products.map((product, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="group relative bg-white p-10 rounded-[2.5rem] shadow-[0_10px_50px_-10px_rgba(0,0,0,0.03)] hover:shadow-[0_40px_80px_-20px_rgba(131,24,67,0.12)] hover:-translate-y-3 transition-all duration-500"
              >
                <div className="aspect-square mb-10 flex items-center justify-center p-6 bg-[#FDF2F8]/50 rounded-[2rem]">
                  <img src={product.img} alt={product.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700 drop-shadow-md" />
                </div>
                <div className="space-y-6 text-center">
                  <div>
                    <h3 className="text-2xl font-playfair font-black text-[#2D1B24]">{product.name}</h3>
                    <p className="text-deepMagenta/60 text-[11px] font-bold uppercase tracking-[0.3em] mt-2">{product.desc}</p>
                  </div>
                  <p className="text-4xl font-playfair font-black text-deepMagenta">{product.price}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="relative py-40 px-6 md:px-20 bg-[#2D1B24] rounded-[4rem] mx-6 md:mx-10 mb-20 overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-deepMagenta/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-mauve/5 rounded-full blur-[100px]"></div>
        
        <div className="max-w-4xl mx-auto text-center space-y-16 relative z-10">
          <div className="space-y-6">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="inline-block text-white/40 text-[11px] uppercase tracking-[0.5em] font-bold"
            >
              The Philosophy
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-playfair text-white font-black leading-tight"
            >
              A Symphony of <br /> <span className="text-deepMagenta italic">Ingredients</span>
            </motion.h2>
          </div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-white/80 text-lg md:text-2xl leading-[1.6] font-medium"
          >
            Born from a passion for perfection, <span className="text-white font-black">Samm Macaroon Medley</span> is more than a patisserie. We are curators of joy, crafting edible art that celebrates life's most precious moments. Every shell is hand-piped, every ganache slow-cooked, and every box a promise of sheer elegance.
          </motion.p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-32 px-6 md:px-20 text-[#5E4B56]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-20">
          <div className="space-y-10">
             <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-2xl bg-deepMagenta flex items-center justify-center shadow-xl shadow-deepMagenta/20">
                  <span className="text-[10px] font-black text-white">SAMM</span>
                </div>
                <span className="text-3xl font-playfair font-black text-deepMagenta tracking-tighter">SAMM</span>
             </div>
             <p className="text-[15px] leading-relaxed font-medium">
               Crafting the future of luxury patisserie in India. Where Parisian tradition meets Mumbai soul.
             </p>
             <div className="flex space-x-8">
                <Instagram className="w-6 h-6 cursor-pointer hover:text-deepMagenta hover:scale-110 transition-all" />
                <Twitter className="w-6 h-6 cursor-pointer hover:text-deepMagenta hover:scale-110 transition-all" />
                <Facebook className="w-6 h-6 cursor-pointer hover:text-deepMagenta hover:scale-110 transition-all" />
             </div>
          </div>

          <div className="space-y-10">
            <h4 className="font-black text-[#2D1B24] uppercase tracking-[0.3em] text-[11px]">The House</h4>
            <ul className="space-y-5 text-[14px] font-semibold">
              <li><a href="#" className="hover:text-deepMagenta transition-colors">Our Heritage</a></li>
              <li><a href="#" className="hover:text-deepMagenta transition-colors">Contact the Chef</a></li>
              <li><a href="#" className="hover:text-deepMagenta transition-colors">Bespoke Gifting</a></li>
              <li><a href="#" className="hover:text-deepMagenta transition-colors">Mumbai Delivery</a></li>
            </ul>
          </div>

          <div className="space-y-10">
            <h4 className="font-black text-[#2D1B24] uppercase tracking-[0.3em] text-[11px]">Concierge</h4>
            <ul className="space-y-5 text-[14px] font-semibold">
              <li><a href="#" className="hover:text-deepMagenta transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-deepMagenta transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-deepMagenta transition-colors">Refund Policy</a></li>
            </ul>
          </div>

          <div className="space-y-10">
             <h4 className="font-black text-[#2D1B24] uppercase tracking-[0.3em] text-[11px]">Visit Us</h4>
             <div className="space-y-6 text-[14px] font-semibold">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-deepMagenta/5 flex items-center justify-center text-deepMagenta">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-deepMagenta/5 flex items-center justify-center text-deepMagenta">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span>hello@samm.in</span>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full bg-deepMagenta/5 flex items-center justify-center text-deepMagenta flex-shrink-0">
                    <MapPin className="w-4 h-4 mt-0.5" />
                  </div>
                  <span className="leading-relaxed">45, Marine Drive, <br />Mumbai, Maharashtra 400020</span>
                </div>
             </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-32 pt-10 border-t border-deepMagenta/5 text-center text-[10px] uppercase tracking-[0.5em] font-black text-[#2D1B24]/30">
          © 2026 SAMM Macaroon Medley India. Built for Perfection.
        </div>
      </footer>
    </div>
  );
};

export default App;
