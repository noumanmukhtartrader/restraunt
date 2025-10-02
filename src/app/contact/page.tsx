import Navbar from "../components/navbar";
import Footer from "../components/footer";

const Contact = () => {
  return (
    <div>
      <Navbar />
      <div className="text-center p-6">
        <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
        <form className="max-w-lg mx-auto bg-white p-6 rounded-lg shadow-md">
          <input type="text" placeholder="Name" className="w-full p-2 mb-4 border rounded" />
          <input type="email" placeholder="Email" className="w-full p-2 mb-4 border rounded" />
          <textarea placeholder="Message" className="w-full p-2 mb-4 border rounded h-32"></textarea>
          <button type="submit" className="bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700">
            Send
          </button>
        </form>
        <p className="mt-6 text-gray-600">📍 123 Flavor Street, Food City</p>
        <p className="text-gray-600">📞 +123 456 7890</p>
      </div>
      <Footer />
    </div>
  );
};

export default Contact;
