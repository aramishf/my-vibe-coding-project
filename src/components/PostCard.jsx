import { useState } from 'react';
import { Heart, MessageCircle, Repeat2, Share, MoreHorizontal } from 'lucide-react';

const PostCard = ({ post }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
  };

  const formatCount = (count) => {
    if (count >= 1000) {
      return (count / 1000).toFixed(1) + 'k';
    }
    return count;
  };

  return (
    <article className="bg-[#181818] border border-[#2a2a2a] rounded-xl p-5 mb-4">
      {/* Header */}
      <div className="flex justify-between items-start mb-3">
        <div className="flex gap-3 items-center">
          <img
            src={post.avatar}
            alt={post.username}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-2">
              <span className="text-white font-bold text-base">
                {post.username}
              </span>
              {post.verified && (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="#0095f6"
                  className="flex-shrink-0"
                >
                  <path d="M8 0l2.5 5.5L16 6.5l-4 4 1 6-5-2.5L3 16l1-6-4-4 5.5-1L8 0z" />
                </svg>
              )}
            </div>
            <span className="text-[#777777] text-sm">{post.timestamp}</span>
          </div>
        </div>
        <button className="p-1 text-[#777777] hover:text-[#999999] transition-colors">
          <MoreHorizontal size={20} />
        </button>
      </div>

      {/* Content */}
      <div className="pl-[52px] mb-4">
        <p className="text-white text-[15px] leading-relaxed whitespace-pre-wrap">
          {post.content.split(/(@\w+)/g).map((part, i) =>
            part.startsWith('@') ? (
              <span key={i} className="text-[#0095f6] font-medium">
                {part}
              </span>
            ) : (
              part
            )
          )}
        </p>
      </div>

      {/* Media */}
      {post.image && (
        <div className="pl-[52px] mb-4">
          <img
            src={post.image}
            alt="Post content"
            className="w-full rounded-xl object-cover"
          />
        </div>
      )}

      {/* Interaction Bar */}
      <div className="pl-[52px] flex gap-5">
        <button
          onClick={handleLike}
          className={`flex items-center gap-2 transition-all ${
            isLiked
              ? 'text-[#ff3040]'
              : 'text-[#777777] hover:text-[#999999]'
          }`}
        >
          <Heart
            size={20}
            strokeWidth={2}
            fill={isLiked ? '#ff3040' : 'none'}
            className="transition-all"
          />
          <span className="text-sm">{formatCount(likeCount)}</span>
        </button>

        <button className="flex items-center gap-2 text-[#777777] hover:text-[#999999] transition-colors">
          <MessageCircle size={20} strokeWidth={2} />
          <span className="text-sm">{formatCount(post.comments)}</span>
        </button>

        <button className="flex items-center gap-2 text-[#777777] hover:text-[#999999] transition-colors">
          <Repeat2 size={20} strokeWidth={2} />
          <span className="text-sm">{formatCount(post.reposts)}</span>
        </button>

        <button className="flex items-center gap-2 text-[#777777] hover:text-[#999999] transition-colors">
          <Share size={20} strokeWidth={2} />
        </button>
      </div>
    </article>
  );
};

export default PostCard;
