// app/about/page.jsx

const About = () => {
  return (
    <main className="min-h-screen bg-white p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4 text-red-800">About Our Restaurant</h1>
      <img
        src="/restaurant-about.jpg"
        alt="About Restaurant"
        className="w-full max-w-3xl rounded-lg shadow-md mb-6 mx-auto"
      />
      <p className="text-black-700 leading-relaxed">
        Our restaurant has been serving authentic, flavorful meals for over a decade.
        From our carefully curated ingredients to our warm hospitality, we ensure
        every guest feels at home. Whether you're craving traditional dishes or
        exploring new tastes, our menu has something for everyone.
        <br /><br />
        Visit us and enjoy a memorable dining experience with family and friends.
      </p>
    </main>
  );
};

export default About;
