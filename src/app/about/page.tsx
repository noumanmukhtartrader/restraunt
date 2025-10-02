import Navbar from "../components/navbar";
import Footer from "../components/footer";

const About = () => {
  return (
    <div>
      <Navbar />
      <div className="text-center p-6">
        <h2 className="text-3xl font-bold">About Us</h2>
        <p className="text-gray-600 mt-4">
          Gourmet Delight was founded with a passion for authentic flavors. 
          We bring together the best chefs and freshest ingredients to serve you delicious meals.
        </p>

        {/* Chef Card */}
        <div className="mt-8 p-4 border rounded-lg shadow bg-white">
          <img src="/chef.jpg" alt="Chef" className="w-40 h-40 object-cover rounded-full mx-auto mb-3" />
          <h3 className="font-bold">Chef Antonio Rossi</h3>
          <p className="text-gray-600">Head Chef with 20 years of experience in Italian cuisine.</p>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default About;
