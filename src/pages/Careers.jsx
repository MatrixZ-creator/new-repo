
const Careers = () => {
  return (
    <div className="py-20 px-6 md:px-12 lg:px-16 xl:px-24 bg-yellow-vibrant min-h-[70vh] flex flex-col items-center justify-center text-center">
      <div className="w-full">
        <h1 className="text-5xl md:text-8xl font-display font-black text-dark-charcoal uppercase tracking-wider mb-6 drop-shadow-md">
          Join The Squad
        </h1>
        <p className="text-xl md:text-2xl font-sans font-bold text-dark-charcoal/80 mb-12">
          We're always looking for flavor mavericks, marketing rockstars, and crunch enthusiasts to join our fast-growing team.
        </p>
        
        <div className="bg-white rounded-3xl p-10 md:p-16 shadow-2xl w-full max-w-5xl mx-auto transform transition-transform hover:scale-[1.02] transform-gpu">
          <h2 className="text-3xl font-display font-black text-dark-charcoal uppercase tracking-widest mb-6">Open Positions</h2>
          <ul className="text-left space-y-6">
            <li className="flex justify-between items-center border-b border-gray-200 pb-4">
              <div>
                <h3 className="text-xl font-bold text-dark-charcoal">Senior Brand Manager</h3>
                <p className="text-gray-500 font-medium">Mumbai, India</p>
              </div>
              <button className="bg-red-600 text-white px-6 py-2 rounded-full font-bold uppercase text-sm hover:bg-dark-charcoal transition-colors">Apply</button>
            </li>
            <li className="flex justify-between items-center border-b border-gray-200 pb-4">
              <div>
                <h3 className="text-xl font-bold text-dark-charcoal">R&D Food Technologist</h3>
                <p className="text-gray-500 font-medium">Bangalore, India</p>
              </div>
              <button className="bg-red-600 text-white px-6 py-2 rounded-full font-bold uppercase text-sm hover:bg-dark-charcoal transition-colors">Apply</button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Careers;
