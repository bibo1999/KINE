import React from 'react'

function Footer() {
  return (
    <footer className="bg-fable-primary text-fable-secondary mt-20">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-body font-bold mb-4">Shop</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/shop/dinnerware" className="hover:text-fable-accent transition-colors">Dinnerware</a></li>
              <li><a href="/shop/glassware" className="hover:text-fable-accent transition-colors">Glassware</a></li>
              <li><a href="/shop/cutlery" className="hover:text-fable-accent transition-colors">Cutlery</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-body font-bold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/about" className="hover:text-fable-accent transition-colors">About Us</a></li>
              <li><a href="/careers" className="hover:text-fable-accent transition-colors">Careers</a></li>
              <li><a href="/sustainability" className="hover:text-fable-accent transition-colors">Sustainability</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-body font-bold mb-4">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/faq" className="hover:text-fable-accent transition-colors">FAQ</a></li>
              <li><a href="/contact" className="hover:text-fable-accent transition-colors">Contact Us</a></li>
              <li><a href="/returns" className="hover:text-fable-accent transition-colors">Returns</a></li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-body font-bold mb-4">Newsletter</h3>
            <p className="text-sm mb-4">Sign up for exclusive offers and news.</p>
            <input
              type="email"
              placeholder="EMAIL ADDRESS"
              className="w-full p-3 bg-fable-secondary text-fable-primary border-none focus:ring-fable-accent focus:border-fable-accent"
            />
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-fable-secondary/20 text-center text-xs">
          &copy; {new Date().getFullYear()} Fable Concept. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer