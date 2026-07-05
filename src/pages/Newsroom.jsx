
const Newsroom = () => {
  return (
    <div className="py-20 px-6 md:px-12 lg:px-16 xl:px-24 bg-white min-h-[70vh]">
      <div className="w-full">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-display font-black text-dark-charcoal uppercase tracking-wider">
            Newsroom
          </h1>
          <div className="w-24 h-2 bg-yellow-vibrant mx-auto mt-4 rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="bg-gray-50 p-8 rounded-3xl border border-gray-100 hover:shadow-xl transition-shadow duration-300">
              <span className="text-red-600 font-bold tracking-widest uppercase text-sm mb-2 block">Press Release</span>
              <h2 className="text-2xl font-bold font-sans text-dark-charcoal mb-4">Crunch Co. Launches New Fiery Ghost Pepper Line</h2>
              <p className="text-gray-600 font-medium mb-6">Read about our latest expansion into the extreme heat category and how we're breaking records in the snack industry.</p>
              <a href="#" className="text-dark-charcoal font-bold uppercase tracking-widest hover:text-red-600 transition-colors underline decoration-2 underline-offset-4">Read Full Story</a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Newsroom;
