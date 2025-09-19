import React from "react";

const Contact: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-center">
      <img
        src="/front.jpg"
        alt="Contact"
        width={220}
        height={220}
        className="mb-6 rounded-full shadow-lg"
      />
      <h1 className="text-4xl font-bold">Stay Connected</h1>
      <p className="mt-4 text-lg">We’d love to hear from you. Drop us a message anytime!</p>
    </main>
  );
};

export default Contact;
