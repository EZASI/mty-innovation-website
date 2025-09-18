import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export default function Products() {
  return (
    <main className="min-h-screen bg-surface-base">
      <Navigation />
      
      <section className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="h1 mb-6">Products</h1>
            <p className="p-lead max-w-3xl mx-auto">
              Cutting-edge AI products and platforms that power the next generation of intelligent applications.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {[
              {
                title: 'AI Platform',
                description: 'End-to-end machine learning platform for model development, deployment, and monitoring.',
                features: ['Model training', 'Automated deployment', 'Performance monitoring', 'A/B testing'],
                status: 'Available'
              },
              {
                title: 'Quant Suite',
                description: 'Comprehensive quantitative analysis tools for financial modeling and risk management.',
                features: ['Portfolio optimization', 'Risk modeling', 'Backtesting', 'Live monitoring'],
                status: 'Available'
              },
              {
                title: 'Data Engine',
                description: 'Real-time data processing and analytics platform with built-in governance.',
                features: ['Real-time processing', 'Data lineage', 'Quality assurance', 'Privacy controls'],
                status: 'Beta'
              },
              {
                title: 'Intelligence API',
                description: 'RESTful API for integrating AI capabilities into existing applications.',
                features: ['Natural language processing', 'Computer vision', 'Predictive analytics', 'Custom models'],
                status: 'Coming Soon'
              }
            ].map((product, index) => (
              <div key={product.title} className="card p-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="h2 text-xl">{product.title}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    product.status === 'Available' ? 'bg-green-500/20 text-green-400' :
                    product.status === 'Beta' ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-blue-500/20 text-blue-400'
                  }`}>
                    {product.status}
                  </span>
                </div>
                <p className="text-text-med mb-6">{product.description}</p>
                <ul className="space-y-2 mb-6">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm text-text-med">
                      <div className="w-2 h-2 bg-brand-accent rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="btn-primary w-full">
                  {product.status === 'Available' ? 'Learn More' : 
                   product.status === 'Beta' ? 'Request Access' : 'Get Notified'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
