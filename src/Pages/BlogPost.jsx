import React, { useState, useEffect } from 'react';
import { Calendar, MessageSquare } from 'lucide-react';

// Пример аватарок (можно заменить на свои)
const avatars = [
  '/Images/avatar1.jpg',
  '/Images/avatar2.jpg',
  '/Images/avatar3.jpg',
  '/Images/avatar4.jpg',
  '/Images/avatar5.jpg',
  '/Images/avatar6.jpg',
];

const defaultComments = [
  {
    id: 1,
    name: 'Ahmed Ure',
    avatar: avatars[0],
    text: 'Seems split into two different plates! Super vibrant visuals. Excited to try with avocado, love it a lot.',
    date: '2 hours ago',
  },
  {
    id: 2,
    name: 'Qin Yan',
    avatar: avatars[1],
    text: 'Such good advice! Intense golden ✨',
    date: '2 hours ago',
  },
  {
    id: 3,
    name: 'Henri Bau',
    avatar: avatars[2],
    text: 'Synth succulents chicharrones kickstarter vegan pour-over. I haven’t split yourself that much before, you made me laugh a little, it’s funny and very quirky.',
    date: '2 hours ago',
  },
  {
    id: 4,
    name: 'Dawn Lord',
    avatar: avatars[3],
    text: 'Seems split into two different plates! Super vibrant visuals. Excited to try with avocado, love it a lot.',
    date: '2 hours ago',
  },
  {
    id: 5,
    name: 'Nikhil Gold',
    avatar: avatars[4],
    text: 'Seems split into two different plates! Super vibrant visuals. Excited to try with avocado, love it a lot.',
    date: '2 hours ago',
  },
  {
    id: 6,
    name: 'Nguyen Died',
    avatar: avatars[5],
    text: 'Synth succulents chicharrones kickstarter vegan pour-over. I haven’t split yourself that much before, you made me laugh a little, it’s funny and very quirky.',
    date: '2 hours ago',
  },
];

const AUTHOR = {
  name: 'Julie Gomez',
  avatar: '/Images/author.jpg',
  date: 'Aug 19, 2025',
  desc: 'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don’t look even slightly believable. If you are not inspecting, reread, humour, or new characteristic words etc.',
};

const BlogPost = () => {
  // localStorage для комментариев
  const [comments, setComments] = useState([]);
  const [visibleCount, setVisibleCount] = useState(6);
  const [newComment, setNewComment] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('blog_comments');
    if (saved) {
      setComments(JSON.parse(saved));
    } else {
      setComments(defaultComments);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('blog_comments', JSON.stringify(comments));
  }, [comments]);

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    const avatar = avatars[Math.floor(Math.random() * avatars.length)];
    const entry = {
      id: Date.now(),
      name: 'Anonymous',
      avatar,
      text: newComment.trim(),
      date: 'just now',
    };
    setComments([entry, ...comments]);
    setNewComment('');
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 6);
  };

  return (
    <div className="flex justify-center bg-[#f5f6fa] min-h-screen py-8">
      <div className="bg-white max-w-[600px] w-full rounded-2xl shadow-lg px-8 py-8 flex flex-col gap-6
        sm:max-w-full sm:px-2 sm:py-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-400 font-semibold">Blog Post Detail</span>
          <div className="flex gap-2">
            <button className="text-gray-400 hover:text-orange-500"><Calendar size={18} /></button>
            <button className="text-gray-400 hover:text-orange-500"><MessageSquare size={18} /></button>
            <button className="text-gray-400 hover:text-orange-500">•••</button>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-2xl font-bold leading-tight" style={{ fontFamily: '"Playfair Display", serif' }}>
          A full guide to better and smarter cooking
        </h1>
        <div className="flex items-center gap-4 text-gray-500 text-sm">
          <span className="flex items-center gap-1"><Calendar size={16} /> Aug 19, 2025</span>
          <span className="flex items-center gap-1"><MessageSquare size={16} /> {comments.length} Comments</span>
        </div>

        {/* Main Image */}
        <img src="/Images/blog-cover.jpg" alt="cover" className="w-full h-[180px] object-cover rounded-xl" />

        {/* Sections */}
        <div>
          <h2 className="font-semibold text-lg mb-1" style={{ fontFamily: '"Playfair Display", serif' }}>
            Refine the basics
          </h2>
          <p className="text-gray-700 mb-4 text-sm">
            Before diving into new techniques, make sure your knife skills, timing, and preparation are solid. This foundation is crucial for cooking efficiency.
          </p>
          <img src="/Images/blog-step1.jpg" alt="step1" className="w-full h-[120px] object-cover rounded-lg mb-4" />
        </div>

        {/* Quote */}
        <blockquote className="bg-[#fff7ed] border-l-4 border-orange-400 pl-4 py-3 italic text-base text-gray-800 rounded-lg">
          “The secret ingredient is always love, but prep work comes second.”
        </blockquote>

        <div>
          <h2 className="font-semibold text-lg mb-1" style={{ fontFamily: '"Playfair Display", serif' }}>
            Get creative with leftovers
          </h2>
          <p className="text-gray-700 mb-4 text-sm">
            Reinvent yesterday’s meal into today’s masterpiece. Turn grilled veggies into soups, and cooked rice into stir-fry or rice pudding.
          </p>
          <img src="/Images/blog-step2.jpg" alt="step2" className="w-full h-[120px] object-cover rounded-lg mb-4" />
        </div>

        {/* Author Card */}
        <div className="bg-[#f8fafc] rounded-xl p-4 flex items-center gap-3">
          <img src={AUTHOR.avatar} alt="author" className="w-12 h-12 rounded-full object-cover" />
          <div>
            <div className="font-bold text-base">{AUTHOR.name}</div>
            <div className="text-gray-500 text-xs">{AUTHOR.date}</div>
            <div className="text-gray-700 text-xs mt-1">{AUTHOR.desc}</div>
          </div>
        </div>

        {/* Comments */}
        <div>
          <h2 className="font-semibold text-lg mb-3" style={{ fontFamily: '"Playfair Display", serif' }}>
            Comments ({comments.length})
          </h2>
          <div className="flex flex-col gap-0">
            {comments.slice(0, visibleCount).map((comment, idx) => (
              <div key={comment.id} className="flex gap-3 py-3 border-b last:border-b-0">
                <img src={comment.avatar} alt={comment.name} className="w-8 h-8 rounded-full object-cover mt-1" />
                <div className="flex-1">
                  <div className="flex gap-2 items-center">
                    <span className="font-semibold text-gray-800 text-sm">{comment.name}</span>
                    <span className="text-xs text-gray-400">{comment.date}</span>
                  </div>
                  <div className="text-gray-700 text-sm">{comment.text}</div>
                </div>
              </div>
            ))}
            {visibleCount < comments.length && (
              <button
                className="w-full py-2 bg-gray-100 rounded-lg text-gray-700 font-semibold hover:bg-gray-200 text-sm mt-2"
                onClick={handleLoadMore}
              >
                Load 6 more comments
              </button>
            )}
          </div>
        </div>

        {/* Comment Form */}
        <form onSubmit={handleCommentSubmit} className="flex flex-col gap-2 mt-4">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring text-sm"
            placeholder="Add your comment..."
            rows="3"
          />
          <button
            type="submit"
            className="self-end bg-orange-500 hover:bg-orange-600 text-white font-semibold px-5 py-2 rounded text-sm"
          >
            Post Comment
          </button>
        </form>

        {/* Related Posts */}
        <div>
          <h2 className="font-semibold text-lg mb-3 mt-6" style={{ fontFamily: '"Playfair Display", serif' }}>
            You might also like
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {Array(6)
              .fill(null)
              .map((_, index) => (
                <div key={index} className="rounded-lg overflow-hidden bg-white shadow border border-gray-100">
                  <img
                    src={`/Images/related-${index + 1}.jpg`}
                    alt={`Recipe ${index + 1}`}
                    className="w-full h-20 object-cover"
                  />
                  <div className="p-2">
                    <h3 className="font-semibold text-xs">Delicious Recipe {index + 1}</h3>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPost;
 