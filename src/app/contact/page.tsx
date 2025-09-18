import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export default function Contact() {
  return (
    <main className="min-h-screen bg-surface-base">
      <Navigation />
      
      <section className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="h1 mb-6">Contact Us</h1>
            <p className="p-lead max-w-3xl mx-auto">
              Ready to transform your business with AI and data infrastructure? Let's discuss how we can help you build systems that compound.
            </p>
          </div>

          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Form */}
            <div className="card p-8">
              <h2 className="h2 text-xl mb-6">Get in Touch</h2>
              <form className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-text-high mb-2">First Name</label>
                    <input 
                      type="text" 
                      className="w-full rounded-xl2 bg-white/5 px-4 py-3 text-text-high placeholder:text-text-low border border-white/10 focus:border-brand-accent focus:outline-none transition-colors"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-high mb-2">Last Name</label>
                    <input 
                      type="text" 
                      className="w-full rounded-xl2 bg-white/5 px-4 py-3 text-text-high placeholder:text-text-low border border-white/10 focus:border-brand-accent focus:outline-none transition-colors"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-high mb-2">Email</label>
                  <input 
                    type="email" 
                    className="w-full rounded-xl2 bg-white/5 px-4 py-3 text-text-high placeholder:text-text-low border border-white/10 focus:border-brand-accent focus:outline-none transition-colors"
                    placeholder="john@company.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-high mb-2">Company</label>
                  <input 
                    type="text" 
                    className="w-full rounded-xl2 bg-white/5 px-4 py-3 text-text-high placeholder:text-text-low border border-white/10 focus:border-brand-accent focus:outline-none transition-colors"
                    placeholder="Your Company"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-high mb-2">Interest</label>
                  <select className="w-full rounded-xl2 bg-white/5 px-4 py-3 text-text-high border border-white/10 focus:border-brand-accent focus:outline-none transition-colors">
                    <option value="">Select your interest</option>
                    <option value="ai-platform">AI Platform</option>
                    <option value="data-infrastructure">Data Infrastructure</option>
                    <option value="quant-solutions">Quantitative Solutions</option>
                    <option value="consulting">Consulting Services</option>
                    <option value="partnership">Partnership</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-high mb-2">Message</label>
                  <textarea 
                    rows={4}
                    className="w-full rounded-xl2 bg-white/5 px-4 py-3 text-text-high placeholder:text-text-low border border-white/10 focus:border-brand-accent focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your project and requirements..."
                  ></textarea>
                </div>

                <button type="submit" className="btn-primary w-full">
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="card p-8">
                <h3 className="text-xl font-semibold text-text-high mb-6">Office Locations</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-medium text-text-high mb-2">Dubai, UAE</h4>
                    <p className="text-text-med text-sm">
                      Dubai International Financial Centre<br />
                      Level 15, Gate Building<br />
                      DIFC, Dubai, UAE
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium text-text-high mb-2">New York, USA</h4>
                    <p className="text-text-med text-sm">
                      One World Trade Center<br />
                      Suite 8500<br />
                      New York, NY 10007
                    </p>
                  </div>
                </div>
              </div>

              <div className="card p-8">
                <h3 className="text-xl font-semibold text-text-high mb-6">Direct Contact</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-text-high mb-1">General Inquiries</h4>
                    <p className="text-brand-accent">hello@mty-innovation.com</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-text-high mb-1">Business Development</h4>
                    <p className="text-brand-accent">partnerships@mty-innovation.com</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-text-high mb-1">Support</h4>
                    <p className="text-brand-accent">support@mty-innovation.com</p>
                  </div>
                </div>
              </div>

              <div className="card p-8">
                <h3 className="text-xl font-semibold text-text-high mb-4">Response Time</h3>
                <p className="text-text-med text-sm">
                  We typically respond to inquiries within 24 hours during business days. 
                  For urgent matters, please indicate the priority in your message.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
