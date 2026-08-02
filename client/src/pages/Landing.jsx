import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/common/Logo';
import { 
  PlayIcon, 
  CheckCircleIcon,
  SparklesIcon,
  ArrowPathIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';

const Landing = () => {
  return (
    <div className="font-sans antialiased bg-white text-gray-900 selection:bg-indigo-100 selection:text-indigo-900 min-h-screen flex flex-col">
      
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 lg:px-12 fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <Link to="/" className="flex items-center gap-2">
          <Logo showSubtitle={true} />
        </Link>
        
        <div className="hidden md:flex items-center space-x-10">
          <a href="#features" className="text-sm font-semibold text-gray-600 hover:text-indigo-600 transition-colors">Features</a>
          <a href="#pricing" className="text-sm font-semibold text-gray-600 hover:text-indigo-600 transition-colors">Pricing</a>
          <a href="#about" className="text-sm font-semibold text-gray-600 hover:text-indigo-600 transition-colors">About</a>
        </div>

        <div className="flex items-center space-x-4">
          <Link to="/login" className="text-sm font-bold text-gray-700 hover:text-indigo-600 transition-colors hidden sm:block">Log In</Link>
          <Link to="/login" className="bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-bold py-2.5 px-5 rounded-lg shadow-sm shadow-indigo-200 transition-colors">
            Sign Up
          </Link>
        </div>
      </nav>

      <main className="flex-grow pt-20">
        
        {/* Hero Section */}
        <section className="bg-[#f8faff] pt-16 pb-24 lg:pt-32 lg:pb-32 px-6 lg:px-12 relative overflow-hidden">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center relative z-10 gap-16">
            
            {/* Left Content */}
            <div className="lg:w-1/2 flex flex-col items-start text-left">
              <h1 className="text-5xl lg:text-6xl font-extrabold text-[#111827] leading-tight tracking-tight">
                Track Every Dollar <br className="hidden lg:block"/> with AI-Powered <br className="hidden lg:block"/> Precision
              </h1>
              <p className="mt-6 text-xl text-gray-500 font-medium max-w-lg leading-relaxed">
                Automate expense tracking, get intelligent insights, and take control of your financial future
              </p>
              
              <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                <Link to="/login" className="w-full sm:w-auto bg-indigo-500 hover:bg-indigo-600 text-white font-bold text-lg py-4 px-8 rounded-xl shadow-lg shadow-indigo-200 transition-transform transform hover:-translate-y-0.5 text-center">
                  Get Started Free
                </Link>
                <button className="w-full sm:w-auto bg-white border-2 border-indigo-100 hover:border-indigo-200 text-indigo-600 font-bold text-lg py-3.5 px-8 rounded-xl shadow-sm transition-colors flex items-center justify-center gap-2 group">
                  <PlayIcon className="w-5 h-5 text-indigo-500 group-hover:scale-110 transition-transform" />
                  Watch Demo
                </button>
              </div>

              <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-gray-500">
                <CheckCircleIcon className="w-5 h-5 text-emerald-500" />
                Trusted by 50,000+ users • Bank-level security
              </div>
            </div>

            {/* Right Image/Mockup Placeholder */}
            <div className="lg:w-1/2 w-full mt-12 lg:mt-0 relative">
               <div className="relative w-full aspect-[4/3] bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-2xl p-4 transform lg:rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
                  {/* Faux Browser Chrome */}
                  <div className="flex gap-2 mb-3 px-2">
                     <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                     <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                     <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                  </div>
                  {/* Faux App UI inside */}
                  <div className="w-full bg-white h-[calc(100%-24px)] rounded-xl overflow-hidden flex flex-col">
                     <div className="h-10 border-b border-gray-100 flex items-center px-4 justify-between">
                         <div className="w-24 h-4 bg-gray-200 rounded-full"></div>
                         <div className="flex gap-2"><div className="w-6 h-6 bg-gray-200 rounded-full"></div></div>
                     </div>
                     <div className="flex-1 flex p-4 gap-4">
                         <div className="w-48 bg-gray-50 rounded-lg hidden sm:block p-4 space-y-3">
                             <div className="w-full h-8 bg-indigo-100 rounded-md"></div>
                             <div className="w-full h-8 bg-gray-200 rounded-md"></div>
                             <div className="w-full h-8 bg-gray-200 rounded-md"></div>
                         </div>
                         <div className="flex-1 space-y-4">
                             <div className="grid grid-cols-2 gap-4">
                               <div className="h-24 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl relative overflow-hidden"><div className="absolute right-[-20%] top-[-20%] w-24 h-24 bg-white/20 rounded-full blur-xl"></div></div>
                               <div className="h-24 bg-white border border-gray-100 shadow-sm rounded-xl"></div>
                             </div>
                             <div className="h-48 bg-white border border-gray-100 shadow-sm rounded-xl flex items-end p-4 gap-2">
                                {/* Faux Bars */}
                                <div className="flex-1 bg-indigo-100 rounded-t-md h-1/3"></div>
                                <div className="flex-1 bg-indigo-500 rounded-t-md h-2/3"></div>
                                <div className="flex-1 bg-indigo-200 rounded-t-md h-1/2"></div>
                                <div className="flex-1 bg-indigo-600 rounded-t-md h-full"></div>
                                <div className="flex-1 bg-indigo-100 rounded-t-md h-1/4"></div>
                             </div>
                         </div>
                     </div>
                  </div>
               </div>
            </div>
            
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                
                {/* Feature 1 */}
                <div className="bg-white p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-50 flex flex-col items-start hover:-translate-y-1 transition-transform">
                   <div className="w-14 h-14 rounded-full bg-indigo-500 flex items-center justify-center mb-6 shadow-md shadow-indigo-200">
                      <SparklesIcon className="w-7 h-7 text-white" />
                   </div>
                   <h3 className="text-xl font-bold text-gray-900 mb-4">AI-Powered Categorization</h3>
                   <p className="text-gray-500 font-medium leading-relaxed">
                      Automatically categorize expenses with machine learning algorithms that learn from your spending patterns.
                   </p>
                </div>

                {/* Feature 2 */}
                <div className="bg-white p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-50 flex flex-col items-start hover:-translate-y-1 transition-transform">
                   <div className="w-14 h-14 rounded-full bg-indigo-500 flex items-center justify-center mb-6 shadow-md shadow-indigo-200">
                      <ArrowPathIcon className="w-7 h-7 text-white" />
                   </div>
                   <h3 className="text-xl font-bold text-gray-900 mb-4">Real-time Sync</h3>
                   <p className="text-gray-500 font-medium leading-relaxed">
                      Connect all your accounts and get instant updates across all devices with bank-level security.
                   </p>
                </div>

                {/* Feature 3 */}
                <div className="bg-white p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-50 flex flex-col items-start hover:-translate-y-1 transition-transform">
                   <div className="w-14 h-14 rounded-full bg-indigo-500 flex items-center justify-center mb-6 shadow-md shadow-indigo-200">
                      <ChartBarIcon className="w-7 h-7 text-white" />
                   </div>
                   <h3 className="text-xl font-bold text-gray-900 mb-4">Smart Budgeting</h3>
                   <p className="text-gray-500 font-medium leading-relaxed">
                      Get intelligent recommendations and alerts to help you stay on track with your financial goals.
                   </p>
                </div>

             </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-24 bg-[#f8faff]">
           <div className="max-w-7xl mx-auto px-6 lg:px-12">
              <h2 className="text-3xl lg:text-4xl font-extrabold text-center text-gray-900 mb-16">
                 Loved by Finance Professionals
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                 {/* Testimonial 1 */}
                 <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-50 flex flex-col">
                    <div className="w-12 h-12 rounded-full bg-gray-200 mb-6 overflow-hidden">
                       <img src="https://i.pravatar.cc/150?img=1" alt="Profile" className="w-full h-full object-cover"/>
                    </div>
                    <p className="text-gray-600 font-medium mb-8 flex-grow">
                       "Smart Financials has completely transformed how I manage my business expenses. The AI categorization saves me hours every week."
                    </p>
                    <div>
                       <div className="font-bold text-gray-900">Sarah Johnson</div>
                       <div className="text-xs font-semibold text-gray-400">CFO, TechStart Inc</div>
                    </div>
                 </div>

                 {/* Testimonial 2 */}
                 <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-50 flex flex-col">
                    <div className="w-12 h-12 rounded-full bg-gray-200 mb-6 overflow-hidden">
                       <img src="https://i.pravatar.cc/150?img=11" alt="Profile" className="w-full h-full object-cover"/>
                    </div>
                    <p className="text-gray-600 font-medium mb-8 flex-grow">
                       "The real-time insights help me make better financial decisions. I can't imagine going back to spreadsheets."
                    </p>
                    <div>
                       <div className="font-bold text-gray-900">Michael Chen</div>
                       <div className="text-xs font-semibold text-gray-400">Financial Advisor</div>
                    </div>
                 </div>

                 {/* Testimonial 3 */}
                 <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-50 flex flex-col">
                    <div className="w-12 h-12 rounded-full bg-gray-200 mb-6 overflow-hidden">
                       <img src="https://i.pravatar.cc/150?img=5" alt="Profile" className="w-full h-full object-cover"/>
                    </div>
                    <p className="text-gray-600 font-medium mb-8 flex-grow">
                       "Best expense tracking tool I've used. Clean interface, powerful features, and incredibly intuitive to use."
                    </p>
                    <div>
                       <div className="font-bold text-gray-900">Emily Rodriguez</div>
                       <div className="text-xs font-semibold text-gray-400">Entrepreneur</div>
                    </div>
                 </div>
              </div>
           </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-purple-600 to-indigo-600 py-24 px-6 relative overflow-hidden">
           <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"/>
           <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"/>
           
           <div className="max-w-4xl mx-auto text-center relative z-10 flex flex-col items-center">
              <h2 className="text-3xl lg:text-5xl font-extrabold text-white mb-6 leading-tight">
                 Ready to Transform Your <br className="hidden sm:block"/> Expense Management?
              </h2>
              <p className="text-indigo-100 text-lg sm:text-xl font-medium mb-10 max-w-2xl px-4">
                 Join thousands of professionals who trust Smart Financials for their financial tracking
              </p>
              <Link to="/login" className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-lg py-4 px-10 rounded-xl transition-colors backdrop-blur-sm">
                 Start Your Free Trial
              </Link>
              <p className="mt-6 text-sm font-medium text-indigo-200">
                 No credit card required • 14-day free trial
              </p>
           </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-[#111827] pt-16 pb-8 px-6 lg:px-12 text-sm border-t border-gray-800">
         <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            
            <div className="flex flex-col gap-4">
               <h4 className="text-white font-bold text-base mb-2">Product</h4>
               <a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">Features</a>
               <a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">Pricing</a>
               <a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">Security</a>
               <a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">Integrations</a>
               <a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">API</a>
            </div>

            <div className="flex flex-col gap-4">
               <h4 className="text-white font-bold text-base mb-2">Company</h4>
               <a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">About Us</a>
               <a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">Careers</a>
               <a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">Blog</a>
               <a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">Press Kit</a>
               <a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">Contact</a>
            </div>

            <div className="flex flex-col gap-4">
               <h4 className="text-white font-bold text-base mb-2">Resources</h4>
               <a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">Help Center</a>
               <a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">Documentation</a>
               <a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">Community</a>
               <a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">Tutorials</a>
               <a href="#" className="text-gray-400 hover:text-white transition-colors font-medium">Status</a>
            </div>

            <div className="flex flex-col gap-4">
               <h4 className="text-white font-bold text-base mb-2">Connect</h4>
               <div className="flex gap-3 mt-1 text-gray-400 font-bold">
                  {/* Generic social icon blocks */}
                  <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 hover:text-white transition-colors">
                    tw
                  </a>
                  <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 hover:text-white transition-colors">
                    in
                  </a>
                  <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 hover:text-white transition-colors">
                    gh
                  </a>
               </div>
            </div>

         </div>

         <div className="max-w-7xl mx-auto pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-gray-500 font-medium text-xs gap-4">
            <p>© 2024 Smart Financials. All rights reserved.</p>
            <div className="flex gap-6">
               <a href="#" className="hover:text-gray-300">Privacy Policy</a>
               <a href="#" className="hover:text-gray-300">Terms of Service</a>
               <a href="#" className="hover:text-gray-300">Cookie Policy</a>
               <a href="#" className="hover:text-gray-300">GDPR</a>
            </div>
         </div>
      </footer>

    </div>
  );
};

export default Landing;
