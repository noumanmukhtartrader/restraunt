import Navbar from "@/app/components/navbar"
import Footer from "@/app/components/footer";

const Home = () => {
  return (
    <div>
      <Navbar />
      <div className="text-center">
        {/* Hero Banner */}
        <img
          src="/restaurant-banner.jpg"
          alt="Restaurant Banner"
          className="w-full h-72 object-cover rounded-lg shadow-md"
        />
        <h2 className="mt-6 text-3xl font-bold">Welcome to Gourmet Delight</h2>
        <p className="text-gray-600 mt-2">
          Taste the finest cuisines made with love and tradition.
        </p>

        {/* Specialties Section */}
        <h3 className="text-2xl font-bold mt-10">Our Specialties</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <div className="p-4 border rounded-lg shadow bg-white">
            <img
              src="/steak.jpg"
              alt="Steak"
              className="w-full h-40 object-cover rounded-md mb-3"
            />
            <h4 className="font-bold">Grilled Steak</h4>
            <p className="text-gray-600 mt-2">Juicy and tender with secret spices.</p>
          </div>
          <div className="p-4 border rounded-lg shadow bg-white">
            <img
              src="/pasta.jpg"
              alt="Pasta"
              className="w-full h-40 object-cover rounded-md mb-3"
            />
            <h4 className="font-bold">Pasta Alfredo</h4>
            <p className="text-gray-600 mt-2">Creamy Italian delight with herbs.</p>
          </div>
          <div className="p-4 border rounded-lg shadow bg-white">
            <img
              src="/salad.jpg"
              alt="Salad"
              className="w-full h-40 object-cover rounded-md mb-3"
            />
            <h4 className="font-bold">Fresh Salad</h4>
            <p className="text-gray-600 mt-2">Organic greens with tangy dressings.</p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Home;
