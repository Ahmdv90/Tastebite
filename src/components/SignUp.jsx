import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router';
import { Mail, Lock, User, XIcon } from 'lucide-react';
import API from '../../axios/index';
import Button from '../components/UI/Button';
import { UserContext } from './UserContext';

export default function SignUp() {
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { saveUser } = useContext(UserContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await API.post('/auth/register/', {
        first_name: username,
        email,
        password,
      });

      if (response.status === 201 || response.status === 200) {
        const token = response.data.token || response.data.token_key;
        if (token) localStorage.setItem('_token', token);
        const returnedUser = response.data.user || { username, email };
        saveUser(returnedUser);
        navigate('/home');
      }
    } catch (error) {
      console.error('Error during registration:', error);
      alert('Registration failed. Please check your inputs.');
    }
  };

  return (
    <div className="w-full h-screen flex justify-center items-center m-auto ">
      <div className="w-[471px] h-[600px] bg-white border border-gray-300 rounded shadow-lg p-6">
        <div className='w-[350px] h-[500px mx-auto'>
        <div className="flex justify-between items-center mb-4">
          <h1
            className="text-[30px] font-bold pt-10"
            style={{ fontFamily: '"Playfair Display", serif' }}
          >
            SIGN UP
          </h1>
          <div className="relative bottom-5">
            <XIcon onClick={() => navigate('/')} className="cursor-pointer" />
          </div>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6 mt-15">
          <div className="flex items-center border-b border-gray-300">
            <User className="w-5 h-5 mr-2 text-gray-500" />
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Full Name"
              className="w-full p-2 outline-none"
              required
            />
          </div>

          <div className="flex items-center border-b border-gray-300">
            <Mail className="w-5 h-5 mr-2 text-gray-500" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="w-full p-2 outline-none"
              required
            />
          </div>

          <div className="flex items-center border-b border-gray-300">
            <Lock className="w-5 h-5 mr-2 text-gray-500" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full p-2 outline-none"
              required
            />
          </div>

          <Button
            variant="primary"
            type="submit"
            className="m-auto mt-10 flex items-center justify-center w-[143px] h-[48px]"
          >
            Sign up
          </Button> 

          <p className="text-start text-lg text-gray-800 mt-8">
            By creating an account, you agree to our{' '} <br />
            <a href="#" className="text-orange-500 text- font-medium hover:underline">
              Terms & Conditions
            </a>
          </p>
        </form>
        </div>
      </div>
    </div>
  );
}
