import { Search, TrendingUp, Building2, Users, Target } from 'lucide-react';

interface HeroProps {
  onStartSearch: () => void;
}

export function Hero({ onStartSearch }: HeroProps) {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded flex items-center justify-center text-white">
              K
            </div>
            <span className="text-gray-900">Kompea</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Products</a>
            <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Pricing</a>
            <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">Resources</a>
            <a href="#" className="text-gray-600 hover:text-gray-900 transition-colors">About</a>
          </nav>
          
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 text-gray-700 hover:text-gray-900 transition-colors">
              Sign in
            </button>
            <button className="px-5 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors">
              Get started
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full mb-8">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm">Finland's most comprehensive B2B database</span>
          </div>
          
          <h1 className="text-gray-900 mb-6">
            Find your next customer with precision
          </h1>
          
          <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
            Access comprehensive data on over 400,000 Finnish companies. Get real-time insights, 
            contact information, and financial data to power your sales and marketing.
          </p>
          
          {/* Search Box */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search for companies, industries, or decision makers..."
                onClick={onStartSearch}
                className="w-full pl-14 pr-6 py-5 bg-white border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-emerald-500 transition-colors shadow-sm"
              />
            </div>
            
            <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
              <span className="text-gray-500">Try:</span>
              <button 
                onClick={onStartSearch}
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors"
              >
                Software companies
              </button>
              <button 
                onClick={onStartSearch}
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors"
              >
                Helsinki startups
              </button>
              <button 
                onClick={onStartSearch}
                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors"
              >
                Export companies
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mt-20">
          <div className="text-center">
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Building2 className="w-6 h-6 text-emerald-600" />
            </div>
            <div className="text-gray-900 mb-2">400,000+</div>
            <p className="text-gray-600">Companies</p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
            <div className="text-gray-900 mb-2">1M+</div>
            <p className="text-gray-600">Decision makers</p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Target className="w-6 h-6 text-purple-600" />
            </div>
            <div className="text-gray-900 mb-2">Daily</div>
            <p className="text-gray-600">Data updates</p>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-gray-900 text-center mb-12">
            Everything you need to find and reach your ideal customers
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Company Intelligence',
                description: 'Access detailed company profiles with financial data, employee counts, and growth trends.',
                icon: '📊'
              },
              {
                title: 'Contact Database',
                description: 'Find verified email addresses and phone numbers for key decision makers.',
                icon: '👥'
              },
              {
                title: 'Advanced Filters',
                description: 'Search by industry, location, size, revenue, and 50+ other criteria.',
                icon: '🔍'
              },
              {
                title: 'Real-time Updates',
                description: 'Get notified when companies match your criteria or update their information.',
                icon: '🔔'
              },
              {
                title: 'Export & Integrate',
                description: 'Export data to CSV or integrate directly with your CRM system.',
                icon: '🔗'
              },
              {
                title: 'Market Insights',
                description: 'Analyze market trends and identify opportunities in your target segments.',
                icon: '📈'
              }
            ].map((feature, index) => (
              <div key={index} className="bg-white p-6 rounded-xl border border-gray-200">
                <div className="text-3xl mb-4">{feature.icon}</div>
                <h3 className="text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-gray-900 mb-6">
            Start finding your ideal customers today
          </h2>
          <p className="text-gray-600 mb-8">
            Join thousands of sales and marketing professionals using Kompea
          </p>
          <button 
            onClick={onStartSearch}
            className="px-8 py-4 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors"
          >
            Try Kompea for free
          </button>
        </div>
      </div>
    </div>
  );
}
