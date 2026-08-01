import React, { useState } from 'react';
import { Sparkles, Check, ArrowRight, X, Gift, ShoppingBag, Edit3, Dices, Zap, Lightbulb, RotateCw, Copy, CheckCircle2, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AIRecommendationResult, AISurpriseMeResult, Product } from '../types';

interface AIGiftFinderProps {
  onClose?: () => void;
  defaultMode?: 'guided' | 'surprise';
}

export const AIGiftFinder: React.FC<AIGiftFinderProps> = ({ onClose, defaultMode = 'guided' }) => {
  const { products, addToCart, formatPrice, setSelectedProductForEngraving } = useApp();

  const [activeMode, setActiveMode] = useState<'guided' | 'surprise'>(defaultMode);

  // Guided Mode State
  const [step, setStep] = useState(1);
  const [recipient, setRecipient] = useState('Partner');
  const [relationship, setRelationship] = useState('Spouse / Fiancé');
  const [ageGroup, setAgeGroup] = useState('25-34');
  const [gender, setGender] = useState('Female');
  const [occasion, setOccasion] = useState('Anniversary');
  const [budgetMax, setBudgetMax] = useState(5000);
  const [interests, setInterests] = useState<string[]>(['Jewelry & Luxury', 'Personalized Keepsakes']);
  const [location, setLocation] = useState('Mumbai, India');

  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AIRecommendationResult | null>(null);

  // Surprise Me Mode State
  const [surpriseRelationship, setSurpriseRelationship] = useState('Partner / Loved One');
  const [surpriseOccasion, setSurpriseOccasion] = useState('Unexpected Cheer / Just Because');
  const [surpriseVibe, setSurpriseVibe] = useState('🔮 Mystery & Magical Twist');
  const [surpriseBudget, setSurpriseBudget] = useState(5000);

  const [isSurpriseLoading, setIsSurpriseLoading] = useState(false);
  const [surpriseAnimationStep, setSurpriseAnimationStep] = useState(0);
  const [surpriseResult, setSurpriseResult] = useState<AISurpriseMeResult | null>(null);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const recipientOptions = ['Partner', 'Parent', 'Boss / Colleague', 'Best Friend', 'Sibling', 'Child', 'Client'];
  const occasionOptions = ['Anniversary', 'Birthday', 'Wedding', 'Diwali / Festival', 'Promotion', 'Thank You', 'Apology'];
  const interestOptions = ['Jewelry & Luxury', 'Personalized Keepsakes', 'Watches & Tech', 'Gourmet Chocolates', 'Aromatherapy & Spa', 'Handmade Craft'];

  const surpriseRelationshipPills = ['Partner / Spouse', 'Best Friend', 'Mom / Dad', 'Boss / Client', 'Sibling', 'Secret Crush', 'Self Care'];
  const surpriseOccasionPills = ['Unexpected Cheer / Just Because', 'Birthday Twist', 'Anniversary Plot Twist', 'Apology with Style', 'Milestone Celebration', 'Housewarming Delight'];
  const surpriseVibeOptions = [
    { label: '🔮 Mystery & Magical Twist', desc: 'Holographic, laser engraved, QR audio codes' },
    { label: '🎩 Out-of-the-Box Luxury', desc: 'VIP presentation, wax-sealed trunks, gold accents' },
    { label: '🎨 Whimsical & Quirky', desc: 'Fun windup music, unexpected keepsakes, playful notes' },
    { label: '💖 Deep Emotional Memory', desc: 'Sentimental coordinates, personalized forever items' }
  ];

  const toggleInterest = (item: string) => {
    setInterests(prev => prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]);
  };

  const handleRunAIGiftFinder = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/ai/recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          recipient,
          relationship,
          ageGroup,
          gender,
          occasion,
          budgetMin: 500,
          budgetMax,
          interests,
          location
        })
      });

      const data = await response.json();
      setResult(data);
      setStep(3);
    } catch (err) {
      console.error("AI Recommendation error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRunSurpriseMe = async () => {
    setIsSurpriseLoading(true);
    setSurpriseAnimationStep(1);

    const t1 = setTimeout(() => setSurpriseAnimationStep(2), 500);
    const t2 = setTimeout(() => setSurpriseAnimationStep(3), 1000);

    try {
      const response = await fetch('/api/ai/surprise-me', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          relationship: surpriseRelationship,
          occasion: surpriseOccasion,
          vibe: surpriseVibe,
          budgetMax: surpriseBudget
        })
      });

      const data = await response.json();
      setSurpriseResult(data);
    } catch (err) {
      console.error("Surprise Me AI error:", err);
    } finally {
      clearTimeout(t1);
      clearTimeout(t2);
      setIsSurpriseLoading(false);
      setSurpriseAnimationStep(0);
    }
  };

  const handleCopyCardMessage = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMessage(true);
    setTimeout(() => setCopiedMessage(false), 2000);
  };

  const recommendedProducts: Product[] = result
    ? products.filter(p => result.matchingProductIds.includes(p.id))
    : [];

  const surprisePrimaryProduct = surpriseResult
    ? products.find(p => p.id === surpriseResult.matchingProductId) || products[0]
    : null;

  const surpriseBundleProducts = surpriseResult?.additionalMatchedProductIds
    ? products.filter(p => surpriseResult.additionalMatchedProductIds?.includes(p.id))
    : [];

  return (
    <div className="w-full max-w-5xl mx-auto my-4 sm:my-8 px-2 sm:px-6">
      <div className={`bg-slate-950 text-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 md:p-10 shadow-2xl relative overflow-hidden transition-all duration-500 w-full max-w-full ${
        activeMode === 'surprise'
          ? 'border-2 border-purple-500/60 shadow-purple-900/20'
          : 'border border-amber-500/30'
      }`}>
        
        {/* Ambient Glows */}
        {activeMode === 'surprise' ? (
          <>
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none animate-pulse" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/20 rounded-full blur-3xl pointer-events-none animate-pulse" style={{ animationDuration: '4s' }} />
            <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          </>
        ) : (
          <>
            <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
          </>
        )}

        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-5 mb-6 gap-4 relative z-10">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-2xl flex items-center justify-center font-bold shadow-lg shrink-0 transition-all duration-300 ${
              activeMode === 'surprise'
                ? 'bg-gradient-to-tr from-purple-500 via-pink-500 to-amber-400 text-white shadow-purple-500/30 scale-105'
                : 'bg-gradient-to-tr from-amber-500 to-yellow-300 text-slate-950 shadow-amber-500/20'
            }`}>
              {activeMode === 'surprise' ? <Dices className="w-5 h-5 sm:w-6 sm:h-6 animate-bounce" /> : <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 animate-pulse" />}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg sm:text-2xl font-bold font-serif text-white truncate">
                  Aegis AI Gifting Engine
                </h2>
                <span className={`text-[10px] border font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-widest shrink-0 transition-colors ${
                  activeMode === 'surprise'
                    ? 'bg-purple-500/30 text-purple-300 border-purple-500/50 animate-pulse'
                    : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
                }`}>
                  {activeMode === 'surprise' ? '✨ Discovery Mode' : 'Gemini 3.6'}
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-400 truncate">
                {activeMode === 'surprise' 
                  ? 'Unleashing out-of-the-box discovery & unexpected plot-twist gift concepts'
                  : 'Precision gift matching & personalized AI greeting cards'}
              </p>
            </div>
          </div>

          {/* Mode Switcher Tabs */}
          <div className="flex items-center gap-2 bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800 backdrop-blur-md self-start sm:self-auto shrink-0">
            <button
              onClick={() => setActiveMode('guided')}
              className={`flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl text-[11px] sm:text-xs font-bold transition ${
                activeMode === 'guided'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Guided AI</span>
            </button>

            <button
              onClick={() => setActiveMode('surprise')}
              className={`flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-[11px] sm:text-xs font-extrabold transition relative ${
                activeMode === 'surprise'
                  ? 'bg-gradient-to-r from-purple-600 via-pink-600 to-amber-500 text-white shadow-lg shadow-purple-500/30 scale-105'
                  : 'text-amber-300 hover:bg-slate-800/80'
              }`}
            >
              <Dices className="w-3.5 h-3.5" />
              <span>Surprise Me!</span>
              <span className="absolute -top-2 -right-1 bg-red-500 text-white text-[9px] font-extrabold px-1.5 py-0.2 rounded-full uppercase tracking-tighter animate-pulse">
                NEW
              </span>
            </button>

            {onClose && (
              <button
                onClick={onClose}
                className="p-1.5 sm:p-2 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-white transition ml-1"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Dedicated Discovery Mode Visual Banner */}
        {activeMode === 'surprise' && (
          <div className="relative z-10 mb-6 p-3.5 rounded-2xl bg-gradient-to-r from-purple-950/80 via-slate-900/90 to-amber-950/80 border border-purple-500/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xl backdrop-blur-md animate-in fade-in zoom-in-95">
            <div className="flex items-center gap-3">
              <span className="flex h-3 w-3 relative shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-purple-500"></span>
              </span>
              <div>
                <span className="text-xs font-black uppercase tracking-wider text-purple-300 flex items-center gap-1.5">
                  <span>✨ Discovery Mode Activated</span>
                </span>
                <p className="text-[11px] text-slate-300 mt-0.5">
                  Standard search parameters are bypassed. The AI explores unexpected, serendipitous gifts & whimsical presentation plot twists.
                </p>
              </div>
            </div>

            <button
              onClick={() => setActiveMode('guided')}
              className="text-[11px] font-bold text-amber-300 hover:text-amber-200 border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 rounded-xl shrink-0 transition"
            >
              Switch to Standard Search
            </button>
          </div>
        )}

        {/* ========================================================= */}
        {/* MODE 1: SURPRISE ME MODE (Creative Out-of-the-Box Engine) */}
        {/* ========================================================= */}
        {activeMode === 'surprise' && (
          <div className="space-y-6 animate-in fade-in">
            {!surpriseResult && !isSurpriseLoading && (
              <div className="space-y-6">
                {/* Intro Banner */}
                <div className="bg-gradient-to-r from-slate-900 via-amber-950/30 to-slate-900 p-5 rounded-2xl border border-amber-500/30 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/30">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-amber-300">
                      Looking for a Gift That Blows Their Mind?
                    </h3>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      Skip standard flowers and boring coffee mugs. Input just 2 basic details below and our AI Chief Surprise Officer will craft an <strong>unexpected, plot-twist gift experience</strong> complete with custom presentation tricks!
                    </p>
                  </div>
                </div>

                {/* 1. Recipient Relationship */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2 flex items-center gap-2">
                    <span>1. Who is the recipient?</span>
                    <span className="text-[10px] text-amber-400 font-normal lowercase">(relationship)</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {surpriseRelationshipPills.map((rel) => (
                      <button
                        key={rel}
                        onClick={() => setSurpriseRelationship(rel)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                          surpriseRelationship === rel
                            ? 'border-amber-500 bg-amber-500/20 text-amber-300 font-bold shadow-md shadow-amber-500/10'
                            : 'border-slate-800 bg-slate-900/90 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                        }`}
                      >
                        {rel}
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    value={surpriseRelationship}
                    onChange={(e) => setSurpriseRelationship(e.target.value)}
                    placeholder="Or type custom relationship e.g. High School Bestie, Co-founder..."
                    className="mt-2.5 w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500/50"
                  />
                </div>

                {/* 2. Occasion */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2 flex items-center gap-2">
                    <span>2. What is the occasion?</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {surpriseOccasionPills.map((occ) => (
                      <button
                        key={occ}
                        onClick={() => setSurpriseOccasion(occ)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition ${
                          surpriseOccasion === occ
                            ? 'border-amber-500 bg-amber-500/20 text-amber-300 font-bold shadow-md shadow-amber-500/10'
                            : 'border-slate-800 bg-slate-900/90 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                        }`}
                      >
                        {occ}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. Desired Surprise Vibe */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-2">
                    3. Choose Surprise Factor Vibe
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {surpriseVibeOptions.map((v) => (
                      <button
                        key={v.label}
                        onClick={() => setSurpriseVibe(v.label)}
                        className={`p-3.5 rounded-2xl border text-left transition flex items-start justify-between ${
                          surpriseVibe === v.label
                            ? 'border-amber-500 bg-amber-500/20 text-amber-200'
                            : 'border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <div>
                          <div className="font-bold text-xs text-white mb-0.5">{v.label}</div>
                          <div className="text-[11px] text-slate-400">{v.desc}</div>
                        </div>
                        {surpriseVibe === v.label && <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 4. Budget Slider */}
                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-300 mb-2">
                    <span className="uppercase tracking-wider">Maximum Budget</span>
                    <span className="text-amber-400 font-mono text-sm">{formatPrice(surpriseBudget)}</span>
                  </div>
                  <input
                    type="range"
                    min="500"
                    max="20000"
                    step="500"
                    value={surpriseBudget}
                    onChange={(e) => setSurpriseBudget(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-slate-500 font-mono mt-1">
                    <span>₹500</span>
                    <span>₹3,000</span>
                    <span>₹10,000</span>
                    <span>₹20,000+</span>
                  </div>
                </div>

                {/* Generate Button */}
                <div className="pt-4 flex justify-center">
                  <button
                    onClick={handleRunSurpriseMe}
                    className="w-full sm:w-auto flex items-center justify-center gap-3 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 hover:from-amber-600 hover:to-yellow-600 text-slate-950 font-extrabold text-sm px-10 py-4 rounded-2xl shadow-xl hover:scale-105 active:scale-95 transition"
                  >
                    <Dices className="w-5 h-5 animate-spin" />
                    <span>Generate Wild Surprise Gift</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Loading Unboxing Animation */}
            {isSurpriseLoading && (
              <div className="py-16 text-center space-y-6">
                <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
                  <div className="absolute inset-0 bg-amber-500/20 rounded-full animate-ping" />
                  <div className="w-20 h-20 bg-gradient-to-tr from-amber-500 to-yellow-300 text-slate-950 rounded-3xl flex items-center justify-center shadow-2xl relative z-10 animate-bounce">
                    <Gift className="w-10 h-10" />
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold font-serif text-amber-300">
                    {surpriseAnimationStep === 1 && "Bypassing boring gift clichés..."}
                    {surpriseAnimationStep === 2 && "Consulting Aegis AI Chief Surprise Officer..."}
                    {surpriseAnimationStep === 3 && "Unlocking plot-twist customization & presentation trick..."}
                    {surpriseAnimationStep === 0 && "Crafting your surprise experience..."}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2">
                    Analyzing unboxing psychology for {surpriseRelationship} ({surpriseOccasion})
                  </p>
                </div>

                <div className="max-w-xs mx-auto bg-slate-900 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full w-full animate-pulse" />
                </div>
              </div>
            )}

            {/* Surprise Result Presentation */}
            {surpriseResult && !isSurpriseLoading && (
              <div className="space-y-6 animate-in fade-in">
                
                {/* Header Badge */}
                <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-amber-950/60 via-slate-900 to-amber-950/60 border border-amber-500/50 p-4 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-black">
                      🎲
                    </span>
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-400 block">
                        Aegis AI Surprise Concept
                      </span>
                      <h3 className="text-lg font-bold font-serif text-white">
                        {surpriseResult.headline}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 bg-amber-500/20 border border-amber-500/40 px-3.5 py-1.5 rounded-xl">
                    <Zap className="w-4 h-4 text-amber-400" />
                    <span className="text-xs font-black text-amber-300">
                      {surpriseResult.surpriseScore}% Surprise Rating
                    </span>
                  </div>
                </div>

                {/* The Plot Twist Concept Box */}
                <div className="bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-4">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5 mb-1">
                      <Lightbulb className="w-4 h-4" />
                      <span>The Out-of-the-Box Idea</span>
                    </div>
                    <h4 className="text-base font-extrabold text-white">
                      {surpriseResult.surpriseIdeaTitle}
                    </h4>
                  </div>

                  <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 text-xs text-slate-300 leading-relaxed">
                    <strong className="text-amber-300">💡 Why This is Surprisingly Perfect:</strong>
                    <p className="mt-1">{surpriseResult.unconventionalReasoning}</p>
                  </div>

                  {/* Customization Twist */}
                  <div className="bg-amber-500/10 p-3.5 rounded-xl border border-amber-500/30 text-xs text-amber-200 flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-amber-300 font-bold block mb-0.5">Plot Twist Customization:</strong>
                      <span>{surpriseResult.suggestedTwistOrCustomization}</span>
                    </div>
                  </div>

                  {/* Presentation Tip */}
                  <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800 text-xs text-slate-300 flex items-start gap-2.5">
                    <Gift className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-blue-300 font-bold block mb-0.5">🎁 Creative Unboxing / Presentation Trick:</strong>
                      <span>{surpriseResult.creativePresentationTip}</span>
                    </div>
                  </div>
                </div>

                {/* Primary Matched Product Card */}
                {surprisePrimaryProduct && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-2">
                      <Gift className="w-4 h-4 text-amber-400" />
                      <span>Primary Core Gift</span>
                    </h4>

                    <div className="bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-800 flex flex-col sm:flex-row items-center gap-5">
                      <img
                        src={surprisePrimaryProduct.image}
                        alt={surprisePrimaryProduct.title}
                        className="w-full sm:w-44 h-44 object-cover rounded-xl shrink-0"
                      />

                      <div className="flex-1 space-y-2 text-left">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-md font-mono">
                            {surprisePrimaryProduct.category}
                          </span>
                          <span className="text-amber-400 font-extrabold text-base">
                            {formatPrice(surprisePrimaryProduct.price)}
                          </span>
                        </div>

                        <h5 className="font-bold text-base text-white">{surprisePrimaryProduct.title}</h5>
                        <p className="text-xs text-slate-400 line-clamp-2">{surprisePrimaryProduct.subtitle}</p>

                        <div className="flex flex-wrap gap-2 pt-2">
                          <button
                            onClick={() => addToCart(surprisePrimaryProduct)}
                            className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs px-5 py-2.5 rounded-xl transition shadow-lg"
                          >
                            <ShoppingBag className="w-4 h-4" />
                            <span>Add Surprise Gift to Cart</span>
                          </button>

                          {surprisePrimaryProduct.isPersonalized && (
                            <button
                              onClick={() => setSelectedProductForEngraving(surprisePrimaryProduct)}
                              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-bold border border-slate-700"
                            >
                              <Edit3 className="w-4 h-4" />
                              <span>Custom Laser Engraving</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Additional Bundle Items */}
                {surpriseBundleProducts.length > 0 && (
                  <div>
                    <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Complementary Surprise Additions
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {surpriseBundleProducts.map((p) => (
                        <div key={p.id} className="bg-slate-900 p-3 rounded-xl border border-slate-800 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <img src={p.image} alt={p.title} className="w-12 h-12 object-cover rounded-lg" />
                            <div>
                              <div className="text-xs font-bold text-white line-clamp-1">{p.title}</div>
                              <div className="text-[11px] text-amber-400 font-semibold">{formatPrice(p.price)}</div>
                            </div>
                          </div>
                          <button
                            onClick={() => addToCart(p)}
                            className="p-2 rounded-lg bg-amber-500/20 text-amber-300 hover:bg-amber-500 hover:text-slate-950 transition"
                            title="Add to Cart"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* AI Greeting Message */}
                <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 relative">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400">
                      Suggested Handwritten Surprise Card Message
                    </span>
                    <button
                      onClick={() => handleCopyCardMessage(surpriseResult.aiGeneratedMessage)}
                      className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-white"
                    >
                      {copiedMessage ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-green-400" />
                          <span className="text-green-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-sm font-serif italic text-amber-200 whitespace-pre-line leading-relaxed">
                    "{surpriseResult.aiGeneratedMessage}"
                  </p>
                </div>

                {/* Bottom Actions */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-800">
                  <button
                    onClick={handleRunSurpriseMe}
                    className="flex items-center gap-2 text-xs font-bold text-amber-400 hover:text-amber-300 bg-slate-900 hover:bg-slate-800 border border-slate-800 px-4 py-2.5 rounded-xl transition"
                  >
                    <RotateCw className="w-4 h-4" />
                    <span>Try Another Wild Surprise Idea (Reroll)</span>
                  </button>

                  <button
                    onClick={() => setSurpriseResult(null)}
                    className="text-xs text-slate-400 hover:text-white font-medium"
                  >
                    Change Relationship / Occasion
                  </button>
                </div>

              </div>
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/* MODE 2: GUIDED AI FINDER MODE (Existing Step-by-Step) */}
        {/* ========================================================= */}
        {activeMode === 'guided' && (
          <div>
            {/* Step Indicator */}
            <div className="flex items-center justify-between max-w-md mx-auto mb-8 text-xs font-semibold px-1 w-full overflow-hidden">
              <div className={`flex items-center gap-1.5 sm:gap-2 shrink-0 ${step >= 1 ? 'text-amber-400 font-bold' : 'text-slate-500'}`}>
                <span className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center border border-amber-500/40 text-[11px] shrink-0">1</span>
                <span className="text-[11px] sm:text-xs">
                  <span className="hidden sm:inline">Recipient & Occasion</span>
                  <span className="sm:hidden">Recipient</span>
                </span>
              </div>
              <div className="w-3 sm:w-10 h-0.5 bg-slate-800 shrink-0" />
              <div className={`flex items-center gap-1.5 sm:gap-2 shrink-0 ${step >= 2 ? 'text-amber-400 font-bold' : 'text-slate-500'}`}>
                <span className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center border border-amber-500/40 text-[11px] shrink-0">2</span>
                <span className="text-[11px] sm:text-xs">
                  <span className="hidden sm:inline">Budget & Style</span>
                  <span className="sm:hidden">Budget</span>
                </span>
              </div>
              <div className="w-3 sm:w-10 h-0.5 bg-slate-800 shrink-0" />
              <div className={`flex items-center gap-1.5 sm:gap-2 shrink-0 ${step === 3 ? 'text-amber-400 font-bold' : 'text-slate-500'}`}>
                <span className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center border border-amber-500/40 text-[11px] shrink-0">3</span>
                <span className="text-[11px] sm:text-xs">
                  <span className="hidden sm:inline">AI Matches</span>
                  <span className="sm:hidden">Matches</span>
                </span>
              </div>
            </div>

            {/* STEP 1: Recipient & Occasion */}
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-3">
                    1. Who are you gifting today?
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {recipientOptions.map((item) => (
                      <button
                        key={item}
                        onClick={() => setRecipient(item)}
                        className={`p-3 rounded-2xl text-xs font-semibold border transition text-center ${
                          recipient === item
                            ? 'border-amber-500 bg-amber-500/20 text-amber-300 font-bold'
                            : 'border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-3">
                    2. What is the occasion?
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {occasionOptions.map((item) => (
                      <button
                        key={item}
                        onClick={() => setOccasion(item)}
                        className={`p-3 rounded-2xl text-xs font-semibold border transition text-center ${
                          occasion === item
                            ? 'border-amber-500 bg-amber-500/20 text-amber-300 font-bold'
                            : 'border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4">
                  <button
                    onClick={() => setActiveMode('surprise')}
                    className="flex items-center gap-1.5 text-xs text-amber-300 hover:text-amber-200 font-bold bg-amber-500/10 px-3.5 py-2 rounded-xl border border-amber-500/30"
                  >
                    <Dices className="w-3.5 h-3.5" />
                    <span>Try 'Surprise Me!' Mode Instead</span>
                  </button>

                  <button
                    onClick={() => setStep(2)}
                    className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm px-6 py-3 rounded-2xl shadow-lg transition"
                  >
                    <span>Next: Budget & Interests</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Budget & Interests */}
            {step === 2 && (
              <div className="space-y-6 animate-in fade-in">
                <div>
                  <div className="flex justify-between text-xs font-bold text-slate-300 mb-2">
                    <span className="uppercase tracking-wider">Maximum Budget</span>
                    <span className="text-amber-400 font-mono text-sm">{formatPrice(budgetMax)}</span>
                  </div>
                  <input
                    type="range"
                    min="500"
                    max="20000"
                    step="500"
                    value={budgetMax}
                    onChange={(e) => setBudgetMax(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] text-slate-500 font-mono mt-1">
                    <span>₹500</span>
                    <span>₹5,000</span>
                    <span>₹10,000</span>
                    <span>₹20,000+</span>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-3">
                    Recipient Interests & Style Preferences
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {interestOptions.map((interest) => {
                      const isSelected = interests.includes(interest);
                      return (
                        <button
                          key={interest}
                          onClick={() => toggleInterest(interest)}
                          className={`px-4 py-2 rounded-xl text-xs font-semibold border flex items-center gap-1.5 transition ${
                            isSelected
                              ? 'border-amber-500 bg-amber-500/20 text-amber-300'
                              : 'border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700'
                          }`}
                        >
                          {isSelected && <Check className="w-3.5 h-3.5 text-amber-400" />}
                          <span>{interest}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex justify-between pt-4 border-t border-slate-800">
                  <button
                    onClick={() => setStep(1)}
                    className="text-xs text-slate-400 hover:text-white font-medium"
                  >
                    Back to Recipient
                  </button>

                  <button
                    onClick={handleRunAIGiftFinder}
                    disabled={isLoading}
                    className="flex items-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-600 hover:from-amber-600 hover:to-yellow-700 text-slate-950 font-extrabold text-sm px-8 py-3.5 rounded-2xl shadow-xl hover:scale-105 transition"
                  >
                    <Sparkles className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                    <span>{isLoading ? 'AI Analyzing Gifts...' : 'Generate AI Recommendations'}</span>
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Results Display */}
            {step === 3 && result && (
              <div className="space-y-6 animate-in fade-in">
                <div className="bg-slate-900/90 border border-amber-500/40 p-5 rounded-2xl">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400 block mb-1">
                    AI Recommendation Report
                  </span>
                  <h3 className="text-xl font-bold font-serif text-white">
                    {result.headline}
                  </h3>
                  <p className="text-xs text-slate-300 mt-1">
                    {result.summary}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-2">
                    <Gift className="w-4 h-4 text-amber-400" />
                    <span>AI Matched Luxury Gifts</span>
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {recommendedProducts.map((p) => {
                      const reasoning = result.reasoningMap[p.id];
                      return (
                        <div key={p.id} className="bg-slate-900 rounded-2xl p-4 border border-slate-800 flex flex-col justify-between">
                          <div>
                            <img src={p.image} alt={p.title} className="w-full h-40 object-cover rounded-xl mb-3" />
                            <h5 className="font-bold text-sm text-white line-clamp-1">{p.title}</h5>
                            <span className="text-amber-400 font-extrabold text-sm block mt-1">{formatPrice(p.price)}</span>
                            {reasoning && (
                              <p className="text-[11px] text-slate-300 mt-2 bg-slate-950/60 p-2 rounded-lg border border-slate-800">
                                💡 <strong>Why AI Matched:</strong> {reasoning}
                              </p>
                            )}
                          </div>

                          <div className="flex gap-2 mt-4">
                            <button
                              onClick={() => addToCart(p)}
                              className="flex-1 flex items-center justify-center gap-1 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs py-2 rounded-xl transition"
                            >
                              <ShoppingBag className="w-3.5 h-3.5" />
                              <span>Add to Cart</span>
                            </button>
                            {p.isPersonalized && (
                              <button
                                onClick={() => setSelectedProductForEngraving(p)}
                                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 border border-slate-700"
                                title="Custom Engraving"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 relative">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400 block mb-1">
                    Suggested Handwritten Card Message
                  </span>
                  <p className="text-sm font-serif italic text-amber-200 whitespace-pre-line leading-relaxed">
                    "{result.aiGeneratedMessage}"
                  </p>
                </div>

                <div className="flex justify-between pt-4 border-t border-slate-800">
                  <button
                    onClick={() => setStep(1)}
                    className="text-xs text-slate-400 hover:text-white"
                  >
                    Start New AI Search
                  </button>

                  {onClose && (
                    <button
                      onClick={onClose}
                      className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl"
                    >
                      Close & Continue Shopping
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
