
import React, { useState, useCallback, useMemo } from 'react';
import { AppState, ProposalDetails, GeneratedProposal } from './types';
import { generateProposalContent } from './services/geminiService';
import HeartCanvas from './components/HeartCanvas';

const Confetti: React.FC = () => {
  const particles = useMemo(() => {
    const colors = [
      '#fecaca', '#f9a8d4', '#f43f5e', '#fb7185', // Pinks & Roses
      '#ec4899', '#db2777', '#be185d', // Deep Pinks
      '#8b5cf6', '#a78bfa', // Purples
      '#fbbf24', '#f59e0b', // Golds
      '#ffffff' // White highlights
    ];
    const symbols = ['❤', '💖', '✨', '🌸', '💕'];

    return [...Array(150)].map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 5}s`,
      duration: `${Math.random() * 3 + 3}s`, // Varied falling speed
      color: colors[Math.floor(Math.random() * colors.length)],
      scale: Math.random() * 1.5 + 0.5,
      symbol: symbols[Math.floor(Math.random() * symbols.length)],
      rotation: `${Math.random() * 360}deg`
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute animate-confetti"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            color: p.color,
            fontSize: `${p.scale}rem`,
            transform: `rotate(${p.rotation})`
          }}
        >
          {p.symbol}
        </div>
      ))}
    </div>
  );
};

const Sparkle: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <div
    className="absolute animate-sparkle text-yellow-400 pointer-events-none z-20"
    style={{ fontSize: '1.5rem', ...style }}
  >
    ✨
  </div>
);

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.WELCOME);
  const [details, setDetails] = useState<ProposalDetails>({
    partnerName: '',
    yourName: '',
    firstMetLocation: '',
    favoriteMemory: '',
    partnerQualities: ''
  });
  const [proposal, setProposal] = useState<GeneratedProposal | null>(null);
  const [noBtnPos, setNoBtnPos] = useState({ x: 0, y: 0 });
  const [isNoMoving, setIsNoMoving] = useState(false);

  const handleStart = () => setAppState(AppState.SETUP);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAppState(AppState.GENERATING);
    try {
      const result = await generateProposalContent(details);
      setProposal(result);
      setAppState(AppState.REVEAL);
    } catch (error) {
      console.error(error);
      alert(`Something went wrong crafting your magic: ${(error as Error).message}. Please try again.`);
      setAppState(AppState.SETUP);
    }
  };

  const moveNoButton = useCallback(() => {
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);
    setNoBtnPos({ x, y });
    setIsNoMoving(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <HeartCanvas />

      {appState === AppState.WELCOME && (
        <div className="max-w-2xl text-center space-y-8 animate-slide-up">
          <h1 className="text-6xl md:text-8xl font-dancing text-rose-600 drop-shadow-md animate-heartbeat">
            Our Love Story
          </h1>
          <p className="text-xl md:text-2xl font-playfair text-gray-700 italic opacity-0 animate-slide-up stagger-1">
            "Every love story is beautiful, but ours is my favorite."
          </p>
          <button
            onClick={handleStart}
            className="px-12 py-4 bg-rose-500 text-white rounded-full text-xl font-semibold shadow-xl hover:bg-rose-600 transition-all transform hover:scale-105 active:scale-95 opacity-0 animate-slide-up stagger-2"
          >
            Craft Our Moment
          </button>
        </div>
      )}

      {appState === AppState.SETUP && (
        <div className="w-full max-w-xl bg-white/95 backdrop-blur-sm p-8 rounded-3xl shadow-2xl space-y-6 animate-slide-up border border-rose-100">
          <h2 className="text-3xl font-playfair font-bold text-rose-800 text-center">Personalize Your Proposal</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="opacity-0 animate-slide-up stagger-1">
              <label className="block text-sm font-semibold text-rose-900 mb-1">Her/His Name</label>
              <input
                required
                className="mt-1 block w-full px-4 py-2 border border-rose-200 rounded-lg focus:ring-rose-500 focus:border-rose-500 bg-white text-rose-950 font-medium placeholder-rose-200"
                value={details.partnerName}
                onChange={e => setDetails({ ...details, partnerName: e.target.value })}
                placeholder="Name"
              />
            </div>
            <div className="opacity-0 animate-slide-up stagger-2">
              <label className="block text-sm font-semibold text-rose-900 mb-1">Your Name</label>
              <input
                required
                className="mt-1 block w-full px-4 py-2 border border-rose-200 rounded-lg focus:ring-rose-500 focus:border-rose-500 bg-white text-rose-950 font-medium placeholder-rose-200"
                value={details.yourName}
                onChange={e => setDetails({ ...details, yourName: e.target.value })}
                placeholder="Your Name"
              />
            </div>
            <div className="opacity-0 animate-slide-up stagger-3">
              <label className="block text-sm font-semibold text-rose-900 mb-1">Where did you first meet?</label>
              <input
                required
                placeholder="e.g. A small coffee shop in Seattle"
                className="mt-1 block w-full px-4 py-2 border border-rose-200 rounded-lg focus:ring-rose-500 focus:border-rose-500 bg-white text-rose-950 font-medium placeholder-rose-200"
                value={details.firstMetLocation}
                onChange={e => setDetails({ ...details, firstMetLocation: e.target.value })}
              />
            </div>
            <div className="opacity-0 animate-slide-up stagger-4">
              <label className="block text-sm font-semibold text-rose-900 mb-1">Your favorite memory together?</label>
              <textarea
                required
                className="mt-1 block w-full px-4 py-2 border border-rose-200 rounded-lg focus:ring-rose-500 focus:border-rose-500 bg-white text-rose-950 font-medium placeholder-rose-200 min-h-[100px]"
                value={details.favoriteMemory}
                onChange={e => setDetails({ ...details, favoriteMemory: e.target.value })}
                placeholder="A special moment you shared..."
              />
            </div>
            <button
              type="submit"
              className="w-full py-4 bg-rose-500 text-white rounded-xl font-bold text-lg hover:bg-rose-600 transition-all shadow-lg hover:shadow-rose-200 transform hover:-translate-y-1"
            >
              Prepare the Magic
            </button>
          </form>
        </div>
      )}

      {appState === AppState.GENERATING && (
        <div className="flex flex-col items-center space-y-8 animate-in fade-in duration-1000">
          <div className="relative">
            <div className="w-32 h-32 border-4 border-rose-100 border-t-rose-500 rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center animate-heartbeat text-4xl text-rose-500">❤</div>
          </div>
          <p className="text-3xl font-dancing text-rose-700 animate-pulse text-center max-w-sm">
            Writing your love into the stars...
          </p>
        </div>
      )}

      {appState === AppState.REVEAL && proposal && (
        <div className="max-w-4xl w-full bg-white/90 backdrop-blur-lg p-10 rounded-[3rem] shadow-2xl space-y-12 overflow-y-auto max-h-[90vh] animate-slide-up">
          <div className="rounded-2xl overflow-hidden shadow-2xl transform transition-transform hover:scale-[1.02] duration-500">
            <img src={proposal.imageUrl} alt="Romantic Moment" className="w-full h-auto object-cover max-h-[400px]" />
          </div>

          <div className="space-y-6 text-center animate-slide-up stagger-1">
            <div className="inline-block px-6 py-2 bg-rose-50 text-rose-600 rounded-full text-sm font-bold uppercase tracking-widest border border-rose-100">
              My Dearest {details.partnerName}
            </div>
            <p className="text-xl md:text-3xl leading-relaxed text-gray-800 font-playfair italic whitespace-pre-wrap">
              {proposal.letter}
            </p>
          </div>

          <div className="py-12 border-t border-b border-rose-100 text-center relative opacity-0 animate-slide-up stagger-2">
            <Sparkle style={{ top: '10%', left: '5%' }} />
            <Sparkle style={{ bottom: '10%', right: '5%', animationDelay: '0.5s' }} />
            <p className="font-dancing text-5xl text-rose-500 mb-6">A poem for us...</p>
            <p className="text-xl text-gray-600 italic whitespace-pre-wrap font-playfair">{proposal.poem}</p>
          </div>

          <div className="flex justify-center opacity-0 animate-slide-up stagger-3">
            <button
              onClick={() => setAppState(AppState.QUESTION)}
              className="px-16 py-6 bg-rose-600 text-white rounded-full text-2xl font-bold shadow-2xl hover:bg-rose-700 transition-all transform hover:scale-110 active:scale-95 animate-heartbeat"
            >
              Continue Our Story...
            </button>
          </div>
        </div>
      )}

      {appState === AppState.QUESTION && (
        <div className="text-center space-y-16 animate-in zoom-in-90 duration-1000 relative">
          <h1 className="text-6xl md:text-8xl font-playfair font-bold text-rose-900 leading-tight drop-shadow-sm">
            {details.partnerName}, <br />will you marry me?
          </h1>

          <div className="flex flex-col md:flex-row items-center justify-center gap-12 min-h-[120px]">
            <button
              onClick={() => setAppState(AppState.CELEBRATION)}
              className="px-20 py-8 bg-green-500 text-white rounded-full text-4xl font-bold shadow-2xl hover:bg-green-600 transition-all transform hover:scale-110 z-10 animate-heartbeat"
            >
              YES! 💍
            </button>

            <button
              onMouseEnter={moveNoButton}
              onClick={moveNoButton}
              style={isNoMoving ? { position: 'fixed', left: noBtnPos.x, top: noBtnPos.y } : {}}
              className="px-10 py-5 bg-gray-400 text-white rounded-full text-xl font-bold shadow-lg transition-all opacity-80 hover:opacity-100"
            >
              No
            </button>
          </div>
        </div>
      )}

      {appState === AppState.CELEBRATION && (
        <div className="text-center space-y-12 animate-in zoom-in-50 duration-700 relative z-10">
          <Confetti />
          <h1 className="text-7xl md:text-9xl font-dancing text-rose-600 drop-shadow-2xl animate-heartbeat">
            She said YES! 🎉
          </h1>

          <div className="relative flex justify-center py-10">
            <div className="w-80 h-80 relative flex items-center justify-center">
              <div className="absolute inset-0 animate-ping bg-rose-200 rounded-full opacity-30"></div>
              <div className="absolute inset-0 border-4 border-rose-300 rounded-full scale-110 opacity-20"></div>
              <div className="text-9xl relative z-10 animate-heartbeat filter drop-shadow-2xl">💍</div>
              <Sparkle style={{ top: '-10%', left: '0%' }} />
              <Sparkle style={{ top: '0%', right: '-10%', animationDelay: '0.3s' }} />
              <Sparkle style={{ bottom: '-5%', left: '20%', animationDelay: '0.7s' }} />
              <Sparkle style={{ bottom: '15%', right: '0%', animationDelay: '1.2s' }} />
            </div>
          </div>

          <div className="max-w-xl mx-auto space-y-4">
            <p className="text-4xl font-playfair text-rose-900 italic animate-slide-up stagger-1">
              Forever starts today.
            </p>
            <div className="bg-white/40 p-8 rounded-3xl backdrop-blur-sm opacity-0 animate-slide-up stagger-2 border border-rose-100 shadow-xl">
              <p className="text-2xl text-gray-700 italic font-playfair">"I have found the one whom my soul loves."</p>
            </div>
          </div>

          <button
            onClick={() => {
              setAppState(AppState.WELCOME);
              setIsNoMoving(false);
            }}
            className="text-rose-400 hover:text-rose-600 transition-colors underline underline-offset-8 decoration-dotted"
          >
            Experience the magic again
          </button>
        </div>
      )}

      <footer className="fixed bottom-4 text-rose-300 text-sm font-light opacity-50 text-center w-full animate-pulse">
        Crafted with Love & AI ✨
      </footer>
    </div>
  );
};

export default App;
