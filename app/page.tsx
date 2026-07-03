import React from 'react'

export default function Home() {
  return (
    <main>
      <header className="bg-white shadow sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl text-orange-600">✿✿</span>
            <div>
              <h1 className="font-serif text-2xl lowercase">bud again</h1>
              <small className="text-sm">Body Treatment and Massage</small>
            </div>
          </div>
          <nav>
            <ul className="hidden md:flex gap-6">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#marketplace">Marketplace</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
          <a href="#contact" className="hidden md:inline-block bg-orange-600 text-white px-4 py-2 rounded">Book Appointment</a>
        </div>
      </header>

      <section id="home" className="relative bg-cover bg-center h-[80vh]" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=1600')" }}>
        <div className="absolute inset-0 bg-gradient-to-r from-[#2c1a11e0] to-[#2c1a1140]"></div>
        <div className="container mx-auto px-4 relative z-10 h-full flex items-center">
          <div className="max-w-2xl text-white">
            <h2 className="text-4xl font-serif mb-4">Relax. Your Journey Into Well Being Starts Now</h2>
            <p className="mb-6">Welcome to Budagain Spa, the stylish urban retreat. We provide therapeutic treatments that soothe the body and spirit in a stress-free environment.</p>
            <div className="flex gap-4">
              <a href="#services" className="bg-orange-600 text-white px-4 py-2 rounded">Explore Services</a>
              <a href="#marketplace" className="border border-white text-white px-4 py-2 rounded">Shop Products</a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-orange-600 uppercase tracking-wider font-semibold">Welcome To Budagain Spa</span>
          <h3 className="text-3xl font-serif mt-4">Look And Feel Your Absolute Best</h3>
          <p className="mt-4">At Budagain Spa, we are dedicated to delivering transformative results with a personal touch. Nestled in the heart of Ikorodu, our stylish urban retreat offers customized body treatments, professional massages, and clinical-grade facials specifically engineered to melt stress away and restore your natural glow.</p>
        </div>
        <div>
          <img className="w-full rounded shadow-lg" src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800" alt="Relaxing Spa Atmosphere" />
        </div>
      </section>

      <section id="services" className="bg-[#faf5f0] py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif">Our Treatment Services</h2>
            <p className="mt-2">Meticulously curated therapeutic practices designed to revive your mind, body, and spirit.</p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {/* Service 1 */}
            <div className="bg-white rounded shadow overflow-hidden">
              <img className="w-full h-[220px] object-cover" src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=600" alt="Massage Services" />
              <div className="p-6">
                <h3 className="mb-3">Massage Services</h3>
                <ul className="list-disc pl-5">
                  <li>Swedish Massage</li>
                  <li>Anti-stress Therapy</li>
                  <li>Deep Tissue Massage</li>
                  <li>Body Stretching</li>
                  <li>Back Pain Relief</li>
                  <li>Neck & Shoulder Focus</li>
                </ul>
              </div>
            </div>

            {/* Service 2 */}
            <div className="bg-white rounded shadow overflow-hidden">
              <img className="w-full h-[220px] object-cover" src="https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&q=80&w=600" alt="Body Scrubs" />
              <div className="p-6">
                <h3 className="mb-3">Body Scrub Services</h3>
                <ul className="list-disc pl-5">
                  <li>Dead Sea Salts Treatment</li>
                  <li>Hot Body Scrub</li>
                  <li>Body Polish + Scrub</li>
                  <li>Herbal Body Scrub</li>
                  <li>Spicy Coffee Scrub</li>
                  <li>Moroccan Scrub</li>
                </ul>
              </div>
            </div>

            {/* Service 3 */}
            <div className="bg-white rounded shadow overflow-hidden">
              <img className="w-full h-[220px] object-cover" src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=600" alt="Facial Skincare" />
              <div className="p-6">
                <h3 className="mb-3">Facial Skin Care</h3>
                <ul className="list-disc pl-5">
                  <li>Collagen Facial</li>
                  <li>Vitamin C Radiance Facial</li>
                  <li>Deep Cleansing Facial</li>
                  <li>Rejuvenating Treatment</li>
                  <li>Corrective Specialized Facial</li>
                  <li>Manicure & Pedicure</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="marketplace" className="container mx-auto px-4 py-20">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-serif">The Spa Marketplace</h2>
          <p className="mt-2">Take the luxury treatment experience home with our clinical skincare products and upfront service vouchers.</p>
        </div>

        <div className="grid gap-8 md:grid-cols-4">
          {/* Items - simplified static cards */}
          <div className="bg-white rounded overflow-hidden border">
            <div className="h-48 overflow-hidden">
              <img className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1608248597481-496100c8c836?auto=format&fit=crop&q=80&w=500" alt="Herbal Body Scrub" />
            </div>
            <div className="p-4">
              <span className="text-sm bg-amber-100 text-amber-600 px-2 py-1 rounded">Product</span>
              <h3 className="mt-2">Herbal Body Scrub Polish</h3>
              <p className="text-orange-600 font-semibold">₦15,000</p>
              <button className="mt-3 w-full bg-[#2c1a11] text-white py-2 rounded">Add to Cart</button>
            </div>
          </div>

          <div className="bg-white rounded overflow-hidden border">
            <div className="h-48 overflow-hidden">
              <img className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=500" alt="Vitamin C Serum" />
            </div>
            <div className="p-4">
              <span className="text-sm bg-amber-100 text-amber-600 px-2 py-1 rounded">Product</span>
              <h3 className="mt-2">Vitamin C Glow Serum</h3>
              <p className="text-orange-600 font-semibold">₦22,500</p>
              <button className="mt-3 w-full bg-[#2c1a11] text-white py-2 rounded">Add to Cart</button>
            </div>
          </div>

          <div className="bg-white rounded overflow-hidden border">
            <div className="h-48 overflow-hidden">
              <img className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=500" alt="Massage" />
            </div>
            <div className="p-4">
              <span className="text-sm bg-amber-100 text-amber-600 px-2 py-1 rounded">Voucher</span>
              <h3 className="mt-2">90-Min Deep Tissue Massage</h3>
              <p className="text-orange-600 font-semibold">₦35,000</p>
              <button className="mt-3 w-full bg-[#2c1a11] text-white py-2 rounded">Buy Voucher</button>
            </div>
          </div>

          <div className="bg-white rounded overflow-hidden border">
            <div className="h-48 overflow-hidden">
              <img className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=500" alt="Facial" />
            </div>
            <div className="p-4">
              <span className="text-sm bg-amber-100 text-amber-600 px-2 py-1 rounded">Voucher</span>
              <h3 className="mt-2">Premium Collagen Facial Session</h3>
              <p className="text-orange-600 font-semibold">₦28,000</p>
              <button className="mt-3 w-full bg-[#2c1a11] text-white py-2 rounded">Buy Voucher</button>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-[#1a0f0a] text-[#8c766b] py-20">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-white text-3xl">Visit Our Oasis</h2>
            <p className="mt-4 text-white">Get in touch or stop by our professional wellness location in Lagos to book your session directly.</p>
            <div className="mt-6 space-y-4 text-white">
              <div>
                <strong className="text-orange-600">📍 Location:</strong>
                <p>200c Etim inyanga crescent victory island, Lagos, Nigeria.</p>
              </div>
              <div>
                <strong className="text-orange-600">📞 Call/WhatsApp:</strong>
                <p>08028521555, 08134251184</p>
              </div>
              <div>
                <strong className="text-orange-600">✉️ Email Support:</strong>
                <p>loisoyoria@gmail.com</p>
              </div>
              <div>
                <strong className="text-orange-600">📸 Instagram Communities:</strong>
                <p><a className="underline" href="https://instagram.com/amytherapist" target="_blank">@amytherapist</a></p>
              </div>
            </div>
          </div>

          <div className="bg-white text-[#4a3b32] p-8 rounded">
            <h3 className="text-center mb-4">Schedule Your Retreat</h3>
            <form>
              <div className="mb-4">
                <label className="block mb-2">Your Full Name</label>
                <input className="w-full p-3 border rounded" placeholder="e.g., Amara Okafor" />
              </div>
              <div className="mb-4">
                <label className="block mb-2">Phone Number</label>
                <input className="w-full p-3 border rounded" placeholder="e.g., 08012345678" />
              </div>
              <div className="mb-4">
                <label className="block mb-2">Select Primary Service</label>
                <select className="w-full p-3 border rounded">
                  <option>Swedish Massage Therapy</option>
                  <option>Deep Tissue Focus Massage</option>
                  <option>Hot Herbal Body Scrub</option>
                  <option>Premium Collagen Facial</option>
                  <option>Deluxe Feet & Hand Care</option>
                </select>
              </div>
              <div className="mb-4">
                <label className="block mb-2">Preferred Date</label>
                <input type="date" className="w-full p-3 border rounded" />
              </div>
              <button className="w-full bg-orange-600 text-white p-3 rounded">Secure My Slot</button>
            </form>
          </div>
        </div>
      </section>

      <footer className="bg-[#1a0f0a] text-center text-[#8c766b] py-6">
        <div className="container mx-auto px-4">
          <p>© 2026 Budagain Spa. All Rights Reserved. Excellence in Therapeutic Relaxation.</p>
          <p className="text-sm">Budagain Therapist Team | Handcrafted Luxury Wellness</p>
        </div>
      </footer>
    </main>
  )
}
