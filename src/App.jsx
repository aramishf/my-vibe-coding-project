import Sidebar from './components/Sidebar';
import PostCard from './components/PostCard';

const mockPosts = [
  {
    id: 1,
    username: 'johndoe',
    verified: true,
    avatar: 'https://i.pravatar.cc/150?img=1',
    timestamp: '2h',
    content: "Just shipped a new feature! Really excited about what we're building at @company. Check it out and let me know what you think! 🚀",
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop',
    likes: 234,
    comments: 45,
    reposts: 12,
  },
  {
    id: 2,
    username: 'sarahsmith',
    verified: false,
    avatar: 'https://i.pravatar.cc/150?img=2',
    timestamp: '5h',
    content: 'Morning coffee thoughts: Sometimes the best code is the code you don\'t write. Less is more when it comes to maintainability.',
    image: null,
    likes: 892,
    comments: 127,
    reposts: 34,
  },
  {
    id: 3,
    username: 'techguru_mike',
    verified: true,
    avatar: 'https://i.pravatar.cc/150?img=3',
    timestamp: '12h',
    content: 'Hot take: AI is not replacing developers, it\'s making us focus on what really matters - solving real problems and building great products. The tools are just getting better. What do you think?',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop',
    likes: 1200,
    comments: 456,
    reposts: 89,
  },
  {
    id: 4,
    username: 'designerlisa',
    verified: false,
    avatar: 'https://i.pravatar.cc/150?img=4',
    timestamp: '1d',
    content: 'Spent the whole day perfecting this animation. The details matter! ✨ Sharing with @designcommunity',
    image: null,
    likes: 567,
    comments: 78,
    reposts: 23,
  },
];

function App() {
  return (
    <div className="min-h-screen bg-black">
      <Sidebar />

      <main className="ml-[70px] flex justify-center min-h-screen">
        <div className="w-full max-w-[600px]">
          {/* Header */}
          <header className="sticky top-0 bg-black/80 backdrop-blur-md border-b border-[#1a1a1a] z-10">
            <div className="px-6 py-4 flex justify-center">
              <h1 className="text-base font-bold text-white">Threads</h1>
            </div>
          </header>

          {/* Feed */}
          <div className="px-6 py-5">
            {mockPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
