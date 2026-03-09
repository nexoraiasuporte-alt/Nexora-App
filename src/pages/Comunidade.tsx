import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, MessageCircle, Share2, Search, Plus, ChevronLeft, Trophy, Star } from 'lucide-react';
import { MobileLayout } from '@/components/nexora/MobileLayout';
import { communityPosts, getLevelColor } from '@/lib/nexora-data';

export default function Comunidade() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState(communityPosts);

  const toggleLike = (id: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
  };

  const topUsers = [
    { name: 'João P.', avatar: 'JP', level: 'Elite', points: 1240 },
    { name: 'Ana F.', avatar: 'AF', level: 'Ouro', points: 980 },
    { name: 'Carlos M.', avatar: 'CM', level: 'Prata', points: 720 },
  ];

  return (
    <MobileLayout>
      {/* Header */}
      <div className="px-5 pt-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/dashboard')}
            className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center"
          >
            <ChevronLeft size={20} className="text-foreground" />
          </button>
          <h1 className="text-lg font-black text-foreground">Comunidade</h1>
        </div>
        <button className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center">
          <Search size={18} className="text-foreground" />
        </button>
      </div>

      {/* Top Leaderboard */}
      <div className="mx-5 mt-4 bg-card rounded-3xl p-4 border border-border">
        <div className="flex items-center gap-2 mb-3">
          <Trophy size={16} className="text-chart-4" />
          <h3 className="text-sm font-black text-foreground">Top da Semana</h3>
        </div>
        <div className="flex gap-2">
          {topUsers.map((user, i) => (
            <div key={i} className="flex-1 bg-secondary rounded-2xl p-3 text-center">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-black mx-auto mb-2"
                style={{ backgroundColor: getLevelColor(user.level), color: '#111' }}
              >
                {user.avatar}
              </div>
              <p className="text-foreground font-bold text-xs">{user.name}</p>
              <div className="flex items-center justify-center gap-0.5 mt-1">
                <Star size={10} fill={getLevelColor(user.level)} color={getLevelColor(user.level)} />
                <span className="text-xs font-bold" style={{ color: getLevelColor(user.level) }}>
                  {user.level}
                </span>
              </div>
              <p className="text-muted-foreground text-xs mt-0.5">{user.points} pts</p>
            </div>
          ))}
        </div>
      </div>

      {/* Post button */}
      <div className="mx-5 mt-4">
        <button className="w-full bg-card rounded-2xl p-4 border border-dashed border-border flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-xs font-black text-primary-foreground">
            RS
          </div>
          <span className="text-muted-foreground text-sm">Compartilhe sua evolução...</span>
          <div className="ml-auto">
            <Plus size={20} className="text-primary" />
          </div>
        </button>
      </div>

      {/* Posts */}
      <div className="px-5 mt-4 mb-6 space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="bg-card rounded-3xl border border-border overflow-hidden">
            {/* Post header */}
            <div className="flex items-center gap-3 p-4 pb-3">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-xs font-black text-primary-foreground">
                {post.avatar}
              </div>
              <div className="flex-1">
                <p className="text-foreground font-bold text-sm">{post.user}</p>
                <p className="text-muted-foreground text-xs">{post.time}</p>
              </div>
              <button className="text-muted-foreground">
                <Share2 size={16} />
              </button>
            </div>

            {/* Post image placeholder */}
            <div
              className="bg-secondary mx-4 rounded-2xl flex items-center justify-center"
              style={{ height: '180px' }}
            >
              <div className="text-center">
                <Trophy size={32} className="text-primary mx-auto mb-2" />
                <p className="text-muted-foreground text-xs font-medium">Transformação</p>
              </div>
            </div>

            {/* Caption */}
            <div className="p-4 pt-3">
              <p className="text-foreground text-sm leading-relaxed">{post.caption}</p>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4 px-4 pb-4">
              <button
                onClick={() => toggleLike(post.id)}
                className="flex items-center gap-1.5"
              >
                <Heart
                  size={20}
                  className={post.liked ? 'text-destructive' : 'text-muted-foreground'}
                  fill={post.liked ? 'currentColor' : 'none'}
                />
                <span className={`text-sm font-bold ${post.liked ? 'text-destructive' : 'text-muted-foreground'}`}>
                  {post.likes}
                </span>
              </button>
              <button className="flex items-center gap-1.5">
                <MessageCircle size={20} className="text-muted-foreground" />
                <span className="text-sm font-bold text-muted-foreground">{post.comments}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </MobileLayout>
  );
}
