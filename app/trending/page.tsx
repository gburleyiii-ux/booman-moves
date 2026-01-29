"use client";

import { Heart, Share2, Play, TrendingUp, Trophy, Zap } from "lucide-react";
import Link from "next/link";

export default function TrendingPage() {
  // Mock viral videos
  const videos = [
    { id: 1, username: "@dancequeen", views: "2.3M", likes: "450K", track: "Baltimore Bounce", thumbnail: "🔥" },
    { id: 2, username: "@smooth_moves", views: "1.8M", likes: "380K", track: "Club Pressure", thumbnail: "💎" },
    { id: 3, username: "@djninja", views: "1.5M", likes: "320K", track: "Move Ya Body", thumbnail: "⚡" },
    { id: 4, username: "@vibestribe", views: "1.2M", likes: "290K", track: "Bass Knock", thumbnail: "🚀" },
    { id: 5, username: "@rhythmking", views: "980K", likes: "210K", track: "Baltimore Bounce", thumbnail: "👑" },
    { id: 6, username: "@footwork_god", views: "850K", likes: "180K", track: "Club Pressure", thumbnail: "🎯" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-pink-900">
      {/* Header */}
      <header className="border-b border-white/10 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Zap className="w-8 h-8 text-pink-500" />
            <span className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
              BOOMAN MOVES
            </span>
          </Link>
          <Link
            href="/create"
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full font-black hover:scale-105 transition-transform"
          >
            Create Move
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Page Header */}
        <div className="flex items-center gap-3 mb-8">
          <TrendingUp className="w-10 h-10 text-pink-500" />
          <h1 className="text-5xl font-black text-white">Trending Moves</h1>
        </div>

        {/* Leaderboard Callout */}
        <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-xl rounded-3xl p-8 mb-12 border border-purple-500/30">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Trophy className="w-8 h-8 text-yellow-400" />
                <h2 className="text-3xl font-black text-white">Weekly Contest</h2>
              </div>
              <p className="text-purple-200 text-lg">
                Top 3 videos this week win $1,000 cash prize!
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-black text-white">$10K</div>
              <div className="text-purple-300">Total Prize Pool</div>
            </div>
          </div>
        </div>

        {/* Video Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video, index) => (
            <VideoCard key={video.id} video={video} rank={index + 1} />
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <button className="bg-white/10 backdrop-blur-sm text-white px-12 py-4 rounded-full font-bold hover:bg-white/20 transition-colors border border-white/20">
            Load More Moves
          </button>
        </div>
      </div>
    </div>
  );
}

function VideoCard({ video, rank }: { video: any; rank: number }) {
  return (
    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:scale-105 transition-transform group cursor-pointer">
      {/* Rank Badge */}
      {rank <= 3 && (
        <div className="absolute top-4 left-4 z-10 w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center font-black text-white text-xl">
          #{rank}
        </div>
      )}

      {/* Thumbnail */}
      <div className="relative aspect-[9/16] bg-gradient-to-br from-purple-800 to-pink-800 flex items-center justify-center">
        <div className="text-9xl">{video.thumbnail}</div>
        
        {/* Play Overlay */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
            <Play className="w-10 h-10 text-black ml-1" />
          </div>
        </div>

        {/* Stats Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
          <div className="flex items-center justify-between text-white">
            <div className="flex items-center gap-2">
              <Play className="w-5 h-5" />
              <span className="font-bold">{video.views}</span>
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-pink-500" />
              <span className="font-bold">{video.likes}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="font-bold text-white mb-1">{video.username}</div>
        <div className="text-sm text-purple-300 mb-3">{video.track}</div>
        
        <div className="flex gap-2">
          <button className="flex-1 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-full text-sm font-bold transition-colors flex items-center justify-center gap-2">
            <Heart className="w-4 h-4" />
            Like
          </button>
          <button className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:scale-105 text-white px-4 py-2 rounded-full text-sm font-bold transition-transform flex items-center justify-center gap-2">
            <Share2 className="w-4 h-4" />
            Share
          </button>
        </div>
      </div>
    </div>
  );
}
