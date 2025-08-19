import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router';
import API from '../../axios/index';
import { XIcon, Mail, Lock, Facebook } from 'lucide-react';
import Button from '../components/UI/Button.jsx';
import { UserContext } from './UserContext';

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { saveUser } = useContext(UserContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await API.post('/auth/login/', { email, password });

      if (response.status === 200) {
        const token = response.data.token_key || response.data.token;
        if (token) localStorage.setItem('_token', token);
        const returnedUser = response.data || { email };
        saveUser(returnedUser);
        console.log('Login successful:', response.data);
        navigate('/home');
      }
    } catch (error) {
      console.error('Login error:', error);
      alert('Invalid email or password');
    }
  };

  return (
    <div className="w-full h-screen flex justify-center items-center m-auto ">
      <div className="w-[471px] h-[600px] bg-white border border-gray-300 rounded shadow-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <h1
            className="text-[30px] font-bold pt-6"
            style={{ fontFamily: '"Playfair Display", serif' }}
          >
            LOGIN
          </h1>
          <div className='relative bottom-5'>
            <XIcon onClick={() => navigate('/')} className="cursor-pointer" />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 mt-10">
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

          <div className="flex flex-col space-y-1 mt-10">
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
            <Link
              to="/forgot-password"
              className="text-sm text-orange-500 self-end hover:underline"
            >
              Forgot password?
            </Link>
          </div>

          <Button variant="primary" type="submit" className="m-auto flex items-center justify-center w-[143px] h-[48px] ">
            Login
          </Button>

          <div className="text-center text-gray-900 text-sm mt-8">Or login with</div>

          <div className="flex items-center justify-center gap-2">
            <Button
              variant="facebook"
              className="flex items-center justify-center w-[168px] h-[45px] font-bold font-Inter"
              type="button"
              onClick={() => alert('Вход через Facebook пока не реализован')}
            >
              <Facebook className="w-5 h-5 mr-2 text-[#3B5998]" />
              Facebook
            </Button>
            <Button
              variant="google"
              className="flex text-center justify-center items-center w-[168px] h-[45px] font-bold font-Inter"
              type="button"
              onClick={() => alert('Вход через Google пока не реализован')}
            >
              <img src="/google.svg" alt="Google logo" className="w-5 h-5 mr-2" />
              Google
            </Button>
          </div>

          <div className="text-center text-[16px] mt-10">
            Don’t have an account?{' '}
            <Link to="/signup" className="text-orange-500 font-semibold hover:underline">
              Sign up
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
