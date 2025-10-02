import Navbar from "../components/navbar";
import Footer from "../components/footer";

const Menu = () => {
  return (
    <div>
      <Navbar />
      <div className="text-center p-6">
        <h2 className="text-3xl font-bold mb-6">Our Menu</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 border rounded-lg shadow bg-white">
            <img src="/salad.jpg" alt="Pizza" className="w-full h-40 object-cover rounded-md mb-3" />
            <h4 className="font-bold">Wood-Fired Pizza</h4>
            <p className="text-gray-600">Crispy base with fresh toppings.</p>
          </div>
          <div className="p-4 border rounded-lg shadow bg-white">
            <img src="/steak.jpg" alt="Burger" className="w-full h-40 object-cover rounded-md mb-3" />
            <h4 className="font-bold">Classic Burger</h4>
            <p className="text-gray-600">Juicy beef patty with fresh veggies.</p>
          </div>
          <div className="p-4 border rounded-lg shadow bg-white">
            <img src="/pasta.jpg" alt="Dessert" className="w-full h-40 object-cover rounded-md mb-3" />
            <h4 className="font-bold">Chocolate Lava Cake</h4>
            <p className="text-gray-600">Rich chocolate with molten center.</p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Menu;
