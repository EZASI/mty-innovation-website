import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export default function Solutions() {
  return (
    <main className="min-h-screen bg-surface-base">
      <Navigation />
      
      <section className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="h1 mb-6">Solutions</h1>
            <p className="p-lead max-w-3xl mx-auto">
              Comprehensive AI and data solutions designed to transform your business operations and drive sustainable growth.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: 'Finance & Trading',
                description: 'Quantitative frameworks, risk modeling, and algorithmic trading systems.',
                features: ['Portfolio optimization', 'Risk assessment', 'Automated trading', 'Compliance monitoring']
              },
              {
                title: 'Enterprise AI',
                description: 'Production-grade AI systems with enterprise security and governance.',
                features: ['Model deployment', 'A/B testing', 'Performance monitoring', 'Audit trails']
              },
              {
                title: 'Data Infrastructure',
                description: 'Scalable data pipelines with real-time processing and observability.',
                features: ['Real-time processing', 'Data lineage', 'Quality assurance', 'Privacy controls']
              }
            ].map((solution, index) => (
              <div key={solution.title} className="card p-8">
                <h3 className="h2 text-xl mb-4">{solution.title}</h3>
                <p className="text-text-med mb-6">{solution.description}</p>
                <ul className="space-y-2">
                  {solution.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm text-text-med">
                      <div className="w-2 h-2 bg-brand-accent rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
