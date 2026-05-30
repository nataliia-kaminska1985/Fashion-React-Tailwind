


function PromoSection() {
  return (
    <section className="bg-yellow-400 py-20 flex flex-col items-center text-center">
      <h2 className="text-3xl font-bold text-white mb-4">
        JOIN SHOPPING COMMUNITY TO GET MONTHLY PROMO
      </h2>
      <p className="text-white mb-8">
        Type your email down below and be young wild generation
      </p>
      
      {/* Форма */}
      <div className="bg-white p-2 rounded-lg flex shadow-lg">
        <input 
          type="email" 
          placeholder="Add your email here" 
          className="px-4 py-2 outline-none w-64"
        />
        <button className="bg-black text-white px-6 py-2 rounded-md">
          SEND
        </button>
      </div>
    </section>
  );
}

export default PromoSection;
