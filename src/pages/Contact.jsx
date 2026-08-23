import { MapPin, Phone, Mail, ExternalLink, Building2, Headphones, ShieldCheck } from 'lucide-react';

const Contact = () => {
  return (
    <div className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 lg:px-16 bg-brand-yellow min-h-screen font-sans relative overflow-x-hidden w-full max-w-full">
      
      {/* Decorative ambient background glows */}
      <div className="absolute top-20 left-0 w-80 sm:w-96 h-80 sm:h-96 bg-brand-orange/20 rounded-full blur-3xl pointer-events-none -translate-x-1/4"></div>
      <div className="absolute bottom-20 right-0 w-80 sm:w-96 h-80 sm:h-96 bg-brand-navy/10 rounded-full blur-3xl pointer-events-none translate-x-1/4"></div>

      <div className="max-w-6xl mx-auto relative z-10 w-full space-y-8">
        
        {/* Header Title */}
        <div className="text-center mb-8 max-w-full">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-brand-navy-dark uppercase tracking-tight mb-2">
            Contact Us
          </h1>
          <p className="text-xs sm:text-sm md:text-base font-medium text-brand-navy-dark/80 mb-8 max-w-xl mx-auto leading-relaxed">
            Reach out to Dharampal Satyapal Foods Limited team for any inquiries, corporate feedback, or consumer assistance.
          </p>
        </div>

        {/* Main Headquarters Card (Top Section) */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 sm:p-8 md:p-10 transition-all hover:shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Headquarters Address & Office Contact */}
            <div className="md:col-span-7 space-y-6 md:pr-6 md:border-r border-gray-100">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-red-500 shrink-0" />
                  <h2 className="text-lg sm:text-xl font-normal text-gray-900 tracking-tight">
                    Dharampal Satyapal Foods Limited LTD.
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-gray-500 font-medium leading-relaxed">
                  (Spice division demerged from DS Spiceco Private Limited) DS Headquarters, C, 6-10, Dharampal Satyapal (DS) Road, Sector - 67, Noida – 201309
                </p>
              </div>

              {/* Office Numbers */}
              <div className="space-y-1">
                <h4 className="text-xs sm:text-sm font-bold text-red-500 flex items-center gap-1.5">
                  <Phone className="w-4 h-4" />
                  <span>Office</span>
                </h4>
                <div className="text-xs sm:text-sm font-semibold text-gray-700 pl-5 space-y-0.5">
                  <p>0120-4032200</p>
                  <p>0120-4832860</p>
                </div>
              </div>

              {/* Corporate Email */}
              <div className="space-y-1">
                <h4 className="text-xs sm:text-sm font-bold text-red-500 flex items-center gap-1.5">
                  <Mail className="w-4 h-4" />
                  <span>Email</span>
                </h4>
                <div className="text-xs sm:text-sm font-semibold text-gray-700 pl-5">
                  <a
                    href="mailto:foods@dsgroup.com"
                    className="hover:text-red-600 transition-colors underline underline-offset-4"
                  >tfpl.customercare@jkmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Consumer Care & Google Map */}
            <div className="md:col-span-5 space-y-6 md:pl-2">
              
              {/* Consumer Care Helpline */}
              <div className="space-y-1">
                <h4 className="text-xs sm:text-sm font-bold text-red-500 flex items-center gap-1.5">
                  <Headphones className="w-4 h-4" />
                  <span>Consumer Care Helpline No.</span>
                </h4>
                <p className="text-xs sm:text-sm font-extrabold text-gray-800 pl-5">
                  0120-4832860
                </p>
              </div>

              {/* Google Map Link */}
              <div className="space-y-1">
                <h4 className="text-xs sm:text-sm font-bold text-red-500 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" />
                  <span>Google Map</span>
                </h4>
                <div className="pl-5">
                  <a
                    href="https://www.google.com/maps/place/Fun+Flips/data=!4m2!3m1!1s0x0:0x13abb7f1b35c300c?sa=X&ved=1t:2428&ictx=111"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-gray-800 hover:text-red-600 transition-colors group"
                  >
                    <span>Click Here</span>
                    <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>

              <div className="pt-2">
                <div className="inline-flex items-center gap-2 text-[11px] font-bold text-gray-500 bg-gray-50 px-3 py-2 rounded-2xl border border-gray-200/80">
                  <ShieldCheck className="w-4 h-4 text-green-600 shrink-0" />
                  <span>Official Corporate Communication Desk</span>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Department Cards Grid (CPC & CSD - Bulk Buy Removed) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* CPC Department Card */}
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 sm:p-8 space-y-4 hover:shadow-2xl transition-all">
            <h3 className="text-lg font-black text-gray-900 tracking-wide uppercase border-b border-gray-100 pb-3">
              CPC
            </h3>

            <div className="space-y-3">
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-red-500 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5" />
                  <span>Helpline No.</span>
                </h4>
                <p className="text-xs sm:text-sm font-semibold text-gray-800 pl-5 mt-0.5">
                   011 – 68201770
                </p>
              </div>

              <div>
                <h4 className="text-xs sm:text-sm font-bold text-red-500 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email</span>
                </h4>
                <a
                  href="mailto:chandra.srivastav@dsgroup.com"
                  className="text-xs sm:text-sm font-semibold text-gray-700 hover:text-red-600 transition-colors pl-5 block mt-0.5 underline underline-offset-2"
                >
                  chandra.srivastav@dsgroup.com
                </a>
              </div>
            </div>
          </div>

          {/* CSD Department Card */}
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-6 sm:p-8 space-y-4 hover:shadow-2xl transition-all">
            <h3 className="text-lg font-black text-gray-900 tracking-wide uppercase border-b border-gray-100 pb-3">
              CSD
            </h3>

            <div className="space-y-3">
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-red-500 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5" />
                  <span>Helpline No.</span>
                </h4>
                <p className="text-xs sm:text-sm font-semibold text-gray-800 pl-5 mt-0.5">
                   011 – 68201770
                </p>
              </div>

              <div>
                <h4 className="text-xs sm:text-sm font-bold text-red-500 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email</span>
                </h4>
                <a
                  href="mailto:ravi.upreti@dsgroup.com"
                  className="text-xs sm:text-sm font-semibold text-gray-700 hover:text-red-600 transition-colors pl-5 block mt-0.5 underline underline-offset-2"
                >
                  ravi.upreti@dsgroup.com
                </a>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Contact;
