import React from "react";

const About: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-center">
      <img
        src="/front.jpg
        "
        alt="About"
        width={220}
        height={220}
        className="mb-6 rounded-full shadow-lg"
      />
      <h1 className="text-4xl font-bold">Who We Are</h1>
      <p className="mt-4 text-lg">Our mission is to build clean and fast web applications.</p>
    </main>
  );
};

export default About;
