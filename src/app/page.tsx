import React from "react";

const Home: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-center">
      <img
        src="/front.jpg"
        alt="Home"
        width={220}
        height={220}
        className="mb-6 rounded-full shadow-lg"
      />
      <h1 className="text-4xl font-bold">Home Sweet Home</h1>
      <p className="mt-4 text-lg">Discover the beauty of a simple Next.js 15 project.</p>
    </main>
  );
};

export default Home;
