import React, { useContext, useEffect, useRef, useState } from 'react';
import { FaUser, FaEnvelope, FaLock, FaFacebookF, FaGoogle } from 'react-icons/fa';
import Button from '../components/UI/Button';
import { UserContext } from '../components/UserContext';
import imageCompression from 'browser-image-compression';

export default function Profile() {
  const {
    avatar,
    saveAvatar,
    deleteAvatar,
    user,
    logout,
    deleteAccount,
    disconnectFacebook,
    disconnectGoogle,
    unsubscribeNewsletter,
  } = useContext(UserContext);



  const [preview, setPreview] = useState(avatar || null);
  const fileInputRef = useRef(null);
  const pendingAvatarRef = useRef(null);

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [newsletter, setNewsletter] = useState(false);

  useEffect(() => {
    setPreview(avatar);
  }, [avatar]);

  const handleChangePhoto = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return; 

    try {
      const options = {
        maxSizeMB: 0.2,
        maxWidthOrHeight: 300,
        useWebWorker: true,
      };

      const compressedFile = await imageCompression(file, options);
      const base64 = await imageCompression.getDataUrlFromFile(compressedFile);

      setPreview(base64);
      pendingAvatarRef.current = base64;
    } catch (err) {
      console.error('Ошибка при сжатии:', err);
    }
  };

  const handleDelete = () => {
    deleteAvatar();
    setPreview(null);
    pendingAvatarRef.current = null;
  };

  const handleSave = () => {
    if (pendingAvatarRef.current) {
      saveAvatar(pendingAvatarRef.current);
      pendingAvatarRef.current = null;
    }
    // TODO: добавить сохранение username, email, newsletter в API
    // alert('Profile saved!');
  };

  return (
    <div className="max-w-[1112px] mx-auto px-4 py-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1
          className="text-[36px] font-bold"
          style={{ fontFamily: '"Playfair Display", serif' }}
        >
          Profile
        </h1>
        <Button
          variant="primary"
          onClick={handleSave}
          className="w-[142px] h-[48px] text-[18px] font-[200] cursor-pointer hover:translate-y-[-2px] transition-all duration-200 ease-in-out"
          style={{ fontFamily: '"Playfair Display", serif' }}
        >
          SAVE
        </Button>
      </div>

      <div className="w-full border-b border-[#E3E3E3] mt-10"></div>

      {/* Avatar Section */}
      <div className="flex flex-col md:flex-row items-center gap-8 mt-10">
        <img
          src={preview || 'https://randomuser.me/api/portraits/lego/1.jpg'}
          alt="avatar"
          className="w-40 h-40 rounded-full object-cover"
        />

        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            variant="primary"
            className="w-[216px] h-[48px] text-[18px] font-[200] cursor-pointer hover:translate-y-[-2px] transition-all duration-200 ease-in-out"
            onClick={handleChangePhoto}
          >
            Change photo
          </Button>
          <Button
            variant="secondary"
            className="w-[151px] h-[48px] text-[18px] font-[200] cursor-pointer hover:translate-y-[-2px] transition-all duration-200 ease-in-out"
            onClick={handleDelete}
          >
            Delete
          </Button>
        </div>

        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          className="hidden"
          onChange={handleFileChange}
        />
      </div>

      {/* Profile Form */}
      <div className="mt-10 w-full max-w-3xl">
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Username */}
          <div className="flex flex-col">
            <label
              className="text-xs font-semibold mb-2 text-gray-500 uppercase tracking-wide"
              htmlFor="username"
            >
              USERNAME
            </label>
            <div className="flex items-center border-b border-gray-200 px-3 py-2 focus-within:ring-2 focus-within:ring-primary rounded">
              <FaUser className="text-gray-400 mr-2 flex-shrink-0" />
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full focus:outline-none"
              />
            </div>
          </div>

          {/* Email */}
          <div className="flex flex-col">
            <label
              className="text-xs font-semibold mb-2 text-gray-500 uppercase tracking-wide"
              htmlFor="email"
            >
              EMAIL
            </label>
            <div className="flex items-center border-b border-gray-200 px-3 py-2 focus-within:ring-2 focus-within:ring-primary rounded">
              <FaEnvelope className="text-gray-400 mr-2 flex-shrink-0" />
              <input
                id="email"
                type="email"
                // value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full focus:outline-none"
              />
            </div>
          </div>

          {/* Password */}
          <div className="flex flex-col">
            <label
              className="text-xs font-semibold mb-2 text-gray-500 uppercase tracking-wide"
              htmlFor="password"
            >
              PASSWORD
            </label>
            <div className="relative flex items-center border-b border-gray-200 px-3 py-2 rounded focus-within:ring-2 focus-within:ring-primary">
              <FaLock className="text-gray-400 mr-2 flex-shrink-0" />
              <input
                id="password"
                type="password"
                placeholder="••••••"
                className="w-full focus:outline-none pr-20"
                disabled
              />
              <button
                type="button"
                className="absolute right-2 text-primary text-xs font-semibold"
                tabIndex={-1}
                // onClick={...}
              >
                Change
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Connected Accounts */}
      <div className="mt-10 max-w-3xl">
        <div className="font-bold text-[16px] mb-2">Connected Accounts</div>
        <div className="flex flex-col gap-2">
          {/* Facebook */}
          <div className="flex items-center justify-between border-b border-[#E3E3E3] py-2">
            <div className="flex items-center">
              <FaFacebookF className="text-blue-600 w-6 h-6 mr-2" />
              <span className="font-semibold">facebook</span>
              <span className="ml-2 text-blue-600 underline cursor-pointer">
                {/* {user.facebook} */}
              </span>
            </div>
            <button
              className="text-[#FF6B00] font-semibold hover:underline"
              onClick={(e) => {
                e.preventDefault();
                disconnectFacebook && disconnectFacebook();
              }}
              type="button"
            >
              Disconnect
            </button>
          </div>

          {/* Google */}
          <div className="flex items-center justify-between border-b border-[#E3E3E3] py-2">
            <div className="flex items-center">
              <FaGoogle className="text-red-600 w-6 h-6 mr-2" />
              <span className="font-semibold">Google</span>
              <span className="ml-2 text-blue-600 underline cursor-pointer">
                {/* {user.google} */}
              </span>
            </div>
            <button
              className="text-[#FF6B00] font-semibold hover:underline"
              onClick={(e) => {
                e.preventDefault();
                disconnectGoogle && disconnectGoogle();
              }}
              type="button"
            >
              Disconnect
            </button>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="mt-10 max-w-3xl">
        <div className="font-bold text-[16px] mb-2">Newsletter</div>
        <div className="flex items-center justify-between border-b border-[#E3E3E3] py-2">
          <span>
            {newsletter
              ? 'You are currently subscribed to our newsletter'
              : 'You are not subscribed to our newsletter'}
          </span>
          <button
            className="border border-gray-400 rounded px-4 py-1 text-sm hover:bg-gray-100"
            onClick={(e) => {
              e.preventDefault();
              setNewsletter(false);
              unsubscribeNewsletter && unsubscribeNewsletter();
            }}
            type="button"
            disabled={!newsletter}
          >
            Unsubscribe
          </button>
        </div>
      </div>

      {/* Sign out и Delete Account */}
      <div className="mt-10 max-w-3xl flex justify-between items-center">
        <button
          className="text-gray-500 underline hover:text-black"
          onClick={(e) => {
            e.preventDefault();
            logout && logout();
          }}
          type="button"
        >
          Sign out
        </button>
        <button
          className="text-[#FF6B00] underline font-semibold"
          onClick={(e) => {
            e.preventDefault();
            deleteAccount && deleteAccount();
          }}
          type="button"
        >
          Delete Account
        </button>
      </div>
    </div>
  );
}
