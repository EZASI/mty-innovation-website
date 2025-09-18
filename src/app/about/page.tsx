import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export default function About() {
  return (
    <main className="min-h-screen bg-surface-base">
      <Navigation />
      
      <section className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="h1 mb-6">About MTY Innovation</h1>
            <p className="p-lead max-w-3xl mx-auto">
              We are a technology company focused on building AI systems, data infrastructure, and quantitative strategies that create lasting competitive advantages.
            </p>
          </div>

          <div className="grid gap-16 lg:grid-cols-2 items-center mb-16">
            <div>
              <h2 className="h2 mb-6">Our Mission</h2>
              <p className="text-text-med leading-relaxed mb-6">
                We believe that the future belongs to organizations that can turn complexity into compounding advantage. Our mission is to build the systems and tools that make this transformation possible.
              </p>
              <p className="text-text-med leading-relaxed">
                From AI products that scale with enterprise-grade security to data infrastructure that provides real-time insights, we architect solutions that grow stronger over time.
              </p>
            </div>
            <div className="card p-8">
              <h3 className="text-xl font-semibold text-text-high mb-4">Our Values</h3>
              <ul className="space-y-4">
                {[
                  'Excellence in engineering and design',
                  'Transparency in our processes and outcomes',
                  'Long-term thinking over short-term gains',
                  'Continuous learning and adaptation'
                ].map((value) => (
                  <li key={value} className="flex items-start">
                    <div className="w-2 h-2 bg-brand-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-text-med">{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="text-center">
            <h2 className="h2 mb-8">Leadership Team</h2>
            <div className="grid gap-8 md:grid-cols-3">
              {[
                {
                  name: 'Alex Chen',
                  role: 'Chief Executive Officer',
                  background: 'Former VP of Engineering at leading fintech company'
                },
                {
                  name: 'Sarah Kim',
                  role: 'Chief Technology Officer',
                  background: 'Ex-Principal Engineer at major cloud provider'
                },
                {
                  name: 'Michael Rodriguez',
                  role: 'Chief Data Officer',
                  background: 'Former Head of Data Science at Fortune 500 company'
                }
              ].map((member) => (
                <div key={member.name} className="card p-6 text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-brand-start to-brand-end rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-white font-bold text-xl">{member.name.split(' ').map(n => n[0]).join('')}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-text-high mb-2">{member.name}</h3>
                  <p className="text-brand-accent text-sm mb-3">{member.role}</p>
                  <p className="text-text-med text-sm">{member.background}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
