
export default function Community() {
  return (
    <section className="px-6 mt-5">
      <div className="max-w-7xl mx-auto bg-orange-50 rounded-3xl p-10 md:p-16 text-center">

        <span className="text-orange-500 font-semibold">
          Our Community ❤️
        </span>

        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4">
          Join Our Food Lovers
        </h2>

        <p className="text-gray-500 max-w-xl mx-auto mt-4">
          Discover delicious recipes, share your cooking
          experience and connect with food lovers around the world.
        </p>

        <div className="flex justify-center flex-wrap gap-4 mt-8">
          <button className="bg-orange-500 text-white px-7 py-3 rounded-full hover:bg-orange-600 transition">
            Join Community →
          </button>

        <a href="/recipes">
              <button className="bg-white text-gray-800 px-7 py-3 rounded-full border border-gray-200 hover:bg-gray-100 transition">
            Explore Recipes
          </button>
            </a>
        </div>

        <div className="flex justify-center items-center gap-3 mt-8">
          <div className="flex -space-x-3">
            <img src="https://i.pravatar.cc/100?img=12" className="w-10 h-10 rounded-full border-2 border-white" />
            <img src="https://i.pravatar.cc/100?img=32" className="w-10 h-10 rounded-full border-2 border-white" />
            <img src="https://i.pravatar.cc/100?img=45" className="w-10 h-10 rounded-full border-2 border-white" />
            <img src="https://i.pravatar.cc/100?img=22" className="w-10 h-10 rounded-full border-2 border-white" />
          </div>

          <p className="text-sm text-gray-500">
            Loved by 2,000+ food lovers
          </p>
        </div>

      </div>
    </section>
  );
}
