import React, { useState, useEffect } from 'react';
import emailjs from 'emailjs-com';

export default function Letter({ className = '' }) {
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Пожалуйста, введите корректный email.');
      return;
    }

emailjs.send( 
  "service_fpshihq",        
  "template_r2why9h",         
  {
    email: email,
  },
  "3W2FAeHTgbd9p-i3u"           
)
    .then(() => {
      setSuccess(true);
      setEmail('');
    })
    .catch(() => {
      setError('Ошибка при отправке письма. Попробуйте позже.');
    });
  };

  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => {
        setSuccess(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [success]);

  return (
    <div className={`flex flex-col items-center justify-center bg-[#FFDCD1] py-24 px-6 text-center ${className}`}>
      <h2 className="text-3xl md:text-5xl font-bold mb-8 font-serif">
        Deliciousness <br /> to your inbox
      </h2>
      <p className="text-2xl md:text-xl mb-10">
        Enjoy weekly hand picked recipes and <br className="hidden md:block" /> recommendations
      </p>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-0 max-w-xl mx-auto"
      >
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="px-6 py-4 rounded-none sm:rounded-none sm:rounded-r-none w-full sm:w-auto focus:outline-none text-lg md:text-1xl bg-white border-0 shadow"
        />
        <button
          type="submit"
          className="bg-[#FF6433] hover:bg-[#e55628] text-white px-10 py-4 rounded-none sm:rounded-none sm:rounded-l-none w-full sm:w-auto text-lg md:text-1xl font-semibold"
        >
          JOIN
        </button>
      </form>

      {error && (
        <p className="text-base md:text-lg text-red-600 mt-4">{error}</p>
      )}
      {success && (
        <p className="text-base md:text-lg text-green-600 mt-4">Спасибо за подписку!</p>
      )}

      <p className="text-base md:text-lg text-gray-600 mt-5">
        By joining our newsletter you agree to our{' '}
        <a href="#" className="underline hover:text-black">
          Terms and Conditions
        </a>
      </p>
    </div>
  );
}
