// app/page.jsx

const Home = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 bg-yellow-50">
      <h1 className="text-4xl font-bold mb-6 text-center text-yellow-800">
        Discover Flavors at Our Restaurant
      </h1>
      <p className="text-gray-700 text-center max-w-xl mb-6">
        Welcome to a place where tradition meets taste. Enjoy fresh, flavorful meals prepared with love.
      </p>
      <img
        src="/restaurant-home.jpg"
        alt="Restaurant Interior"
        className="w-full max-w-2xl rounded-lg shadow-lg"
      />
    </main>
  );
};

export default Home;
