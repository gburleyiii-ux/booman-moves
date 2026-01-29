"use client";

import { useState } from "react";
import { Play, Video, Music, Share2, Zap, TrendingUp, Trophy } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-pink-900">
      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500 rounded-full blur-3xl animate-pulse delay-700" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-24 text-center">
          {/* Logo */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <Zap className="w-16 h-16 text-pink-500" />
            <h1 className="text-7xl font-black italic bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-purple-400">
              BOOMAN MOVES
            </h1>
          </div>

          <p className="text-3xl font-bold text-white mb-4">
            Dance to the Beat. Go Viral.
          </p>
          
          <p className="text-xl text-purple-200 mb-12 max-w-2xl mx-auto">
            Create fire dance videos with exclusive Booman tracks. AI helps you hit every beat. Share and blow up.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link
              href="/create"
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-12 py-4 rounded-full font-black text-xl hover:scale-105 transition-transform shadow-2xl shadow-pink-500/50"
            >
              Start Dancing →
            </Link>
            <Link
              href="/trending"
              className="bg-white/10 backdrop-blur-sm text-white px-12 py-4 rounded-full font-bold text-xl hover:bg-white/20 transition-colors border-2 border-white/20"
            >
              Watch Viral Moves
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-3xl mx-auto">
            <StatCard icon={<Video />} value="50K+" label="Videos Created" />
            <StatCard icon={<TrendingUp />} value="2M+" label="Views Today" />
            <StatCard icon={<Trophy />} value="$10K" label="Prize Pool" />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-5xl font-black text-center mb-16 text-white">
          How It Works
        </h2>

        <div className="grid md:grid-cols-3 gap-12">
          <StepCard
            number="1"
            icon={<Music />}
            title="Pick a Track"
            description="Choose from exclusive Booman beats. Baltimore Club, Hip-Hop, House — all fire."
          />
          <StepCard
            number="2"
            icon={<Video />}
            title="Record Your Move"
            description="AI detects the beat drops and suggests dance moves. Hit record and let loose."
          />
          <StepCard
            number="3"
            icon={<Share2 />}
            title="Go Viral"
            description="Auto-watermarked with Booman branding. Share to TikTok, IG, Twitter. Rack up views."
          />
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-5xl font-black text-center mb-16 text-white">
          Why Dancers Love It
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureCard
            icon="🔥"
            title="Exclusive Tracks"
            description="Booman originals you won't find anywhere else"
          />
          <FeatureCard
            icon="🤖"
            title="AI Choreography"
            description="Beat-synced move suggestions in real-time"
          />
          <FeatureCard
            icon="💰"
            title="Win Cash"
            description="Weekly contests for best dance videos"
          />
          <FeatureCard
            icon="📱"
            title="Instant Share"
            description="One-tap export to all social platforms"
          />
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <div className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-xl rounded-3xl p-16 border border-purple-500/30">
          <h2 className="text-5xl font-black mb-6 text-white">
            Ready to Go Viral?
          </h2>
          <p className="text-xl text-purple-200 mb-8">
            Join 50,000+ dancers creating fire content with Booman beats
          </p>
          <Link
            href="/create"
            className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white px-12 py-4 rounded-full font-black text-xl hover:scale-105 transition-transform shadow-2xl shadow-pink-500/50"
          >
            Create Your First Move →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-6 text-center text-purple-300 text-sm">
          <p>© 2026 Booman Moves. Powered by DJ BOOMAN × 130 MODE.</p>
          <div className="flex justify-center gap-6 mt-4">
            <a href="#" className="hover:text-pink-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-pink-400 transition-colors">Privacy</a>
            <a href="https://130-mode.com" className="hover:text-pink-400 transition-colors">130 MODE</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function StatCard({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center mb-3 text-pink-400">
        {icon}
      </div>
      <div className="text-4xl font-black text-white mb-2">{value}</div>
      <div className="text-sm text-purple-300">{label}</div>
    </div>
  );
}

function StepCard({ number, icon, title, description }: { number: string; icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="text-center">
      <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-3xl font-black mx-auto mb-6">
        {number}
      </div>
      <div className="flex items-center justify-center mb-4 text-pink-400">
        <div className="w-12 h-12">{icon}</div>
      </div>
      <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
      <p className="text-purple-200">{description}</p>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: string; title: string; description: string }) {
  return (
    <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-sm text-purple-200">{description}</p>
    </div>
  );
}
