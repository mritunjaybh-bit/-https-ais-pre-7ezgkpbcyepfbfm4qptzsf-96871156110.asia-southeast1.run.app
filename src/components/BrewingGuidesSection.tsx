import React, { useState, useEffect, useRef } from 'react';
import { Currency, CartItem, ProductItem } from '../types';
import {
  Coffee,
  Sparkles,
  Clock,
  Play,
  Pause,
  RotateCcw,
  CheckCircle,
  ChevronRight,
  ChevronLeft,
  Volume2,
  VolumeX,
  Layers,
  Thermometer,
  Lightbulb,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { OptimizedImage } from './OptimizedImage';

interface BrewingGuidesSectionProps {
  currency?: Currency;
  onAddToCart?: (item: CartItem) => void;
  onOpenProductModal?: (item: ProductItem) => void;
}

interface RecipeStep {
  stepNumber: number;
  title: string;
  vietnameseTitle: string;
  durationSeconds?: number;
  shortInstruction: string;
  detailedInstruction: string;
  proTip: string;
  visualHint: string;
}

interface BrewingGuide {
  id: 'phin-sua-da' | 'egg-coffee' | 'sea-salt' | 'coconut-coffee';
  name: string;
  vietnameseName: string;
  subtitle: string;
  origin: string;
  difficulty: 'Easy' | 'Intermediate' | 'Artisan Craft';
  prepTime: string;
  brewTime: string;
  temperature: string;
  headerImage: string;
  equipment: string[];
  ingredients: { item: string; amount: string; note?: string }[];
  steps: RecipeStep[];
}

const playCompletionChime = () => {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(587.33, ctx.currentTime);
    osc1.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.3);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(880, ctx.currentTime);
    osc2.frequency.exponentialRampToValueAtTime(1174.66, ctx.currentTime + 0.3);

    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);

    osc1.start();
    osc2.start();
    osc1.stop(ctx.currentTime + 1.2);
    osc2.stop(ctx.currentTime + 1.2);
  } catch {
    // Ignore audio blocks
  }
};

const BREWING_GUIDES: BrewingGuide[] = [
  {
    id: 'phin-sua-da',
    name: 'Traditional Iced Phin Coffee (Cà Phê Sữa Đá)',
    vietnameseName: 'Cà Phê Sữa Đá Pha Phin Truyền Thống',
    subtitle: 'Slow gravity drip over rich sweetened condensed milk and dense ice cubes.',
    origin: 'Saigon, South Vietnam',
    difficulty: 'Easy',
    prepTime: '2 mins',
    brewTime: '5 mins',
    temperature: '92°C - 96°C',
    headerImage: '/images/vietnamese-phin-drip.jpg',
    equipment: [
      'Stainless Steel Vietnamese Phin Filter (180ml)',
      'Heat-resistant glass tumbler',
      'Kettle with hot water',
      'Stirring spoon',
    ],
    ingredients: [
      { item: 'Vietnamese Ground Coffee (Coarse Grind)', amount: '20g - 25g' },
      { item: 'Sweetened Condensed Milk', amount: '2 - 3 tbsp (30ml - 45ml)' },
      { item: 'Hot Filtered Water (94°C)', amount: '120ml total' },
      { item: 'Ice Cubes', amount: '1 full glass' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Prep Glass & Condensed Milk Layer',
        vietnameseTitle: 'Chuẩn Bị Sữa Đặc & Ly',
        shortInstruction: 'Spoon 2 to 3 tablespoons of sweetened condensed milk into the base of your glass.',
        detailedInstruction:
          'Rinse the metal Phin chamber with warm water, set the base plate atop your glass, and pour 2–3 tablespoons of sweetened condensed milk into the bottom.',
        proTip: 'Pre-warming the metal chamber helps extract cocoa aromatics evenly.',
        visualHint: 'Golden layer of condensed milk resting cleanly at the base.',
      },
      {
        stepNumber: 2,
        title: 'Dose Coffee & Level the Bed',
        vietnameseTitle: 'Cho Cà Phê & Đặt Đĩa Nén',
        shortInstruction: 'Add 20g coarse coffee and rest the gravity damper screen gently on top.',
        detailedInstruction:
          'Shake the chamber lightly so the coffee bed sits flat, then set the damper plate lightly over the grounds without packing too tightly.',
        proTip: 'Press only enough to level the surface so gravity drips smoothly.',
        visualHint: 'Flat dark-roast bed topped gently by the perforated damper.',
      },
      {
        stepNumber: 3,
        title: 'The 45-Second Bloom (Ủ Cà Phê)',
        vietnameseTitle: 'Ủ Cà Phê Nở Đều',
        durationSeconds: 45,
        shortInstruction: 'Pour 20ml of hot water to saturate grounds cleanly for 45 seconds.',
        detailedInstruction:
          'Pour just enough water (about 20ml) to submerge the damper and cover with the lid for 45 seconds so the coffee blooms.',
        proTip: 'Blooming wakes up aromas and prevents thin, hurried dripping.',
        visualHint: 'Warm steam rising as grounds absorb moisture and expand.',
      },
      {
        stepNumber: 4,
        title: 'Slow Gravity Extraction',
        vietnameseTitle: 'Chiết Xuất Nhỏ Giọt Chậm',
        durationSeconds: 270,
        shortInstruction: 'Fill the chamber with 100ml hot water, cover, and watch the steady drip.',
        detailedInstruction:
          'Top up the Phin chamber with 100ml hot water, replace the lid, and allow 4 to 5 minutes for a slow single-drop cadence.',
        proTip: 'Steady 1-drop-per-second rhythm preserves deep caramelised body.',
        visualHint: 'Rich dark coffee pooling slowly over sweet condensed milk.',
      },
      {
        stepNumber: 5,
        title: 'Stir & Pour Over Ice',
        vietnameseTitle: 'Khuấy Đều & Thưởng Thức',
        shortInstruction: 'Remove the Phin, stir until silky caramel-brown, and add ice cubes.',
        detailedInstruction:
          'Flip the Phin lid upside-down as a coaster, stir the dark extract vigorously into the milk, then top with solid ice cubes.',
        proTip: 'Use dense ice cubes that chill fast without diluting the cup.',
        visualHint: 'Velvety amber-gold iced coffee glistening cleanly in glass.',
      },
    ],
  },
  {
    id: 'egg-coffee',
    name: 'Hà Nội Egg Coffee (Cà Phê Trứng)',
    vietnameseName: 'Cà Phê Trứng Phố Cổ Hà Nội',
    subtitle: 'Hot concentrated coffee crowned with whipped golden yolk sabayon.',
    origin: 'Hà Nội Old Quarter',
    difficulty: 'Artisan Craft',
    prepTime: '5 mins',
    brewTime: '5 mins',
    temperature: '94°C + Warm Bath',
    headerImage: '/images/hanoi-egg-coffee.jpg',
    equipment: ['Hand whisk / milk frother', 'Mixing bowl', 'Phin filter', 'Small glass cup'],
    ingredients: [
      { item: 'Room-Temperature Egg Yolks', amount: '2 yolks', note: 'Yolks only' },
      { item: 'Sweetened Condensed Milk', amount: '2 tbsp (30ml)' },
      { item: 'Honey & Vanilla Drop', amount: '1 tsp' },
      { item: 'Concentrated Hot Black Coffee', amount: '60ml' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Combine Yolks & Sweeteners',
        vietnameseTitle: 'Chuẩn Bị Lòng Đỏ & Sữa Đặc',
        shortInstruction: 'Place egg yolks, condensed milk, and honey into a deep mixing bowl.',
        detailedInstruction:
          'Ensure zero egg white remains. Whisking room-temperature yolks with condensed milk and vanilla helps form an airy custard.',
        proTip: 'Room-temperature eggs whip smoothly in half the time.',
        visualHint: 'Rich golden custard base prior to aeration.',
      },
      {
        stepNumber: 2,
        title: 'Whip Into Sabayon Cloud',
        vietnameseTitle: 'Đánh Bọt Kem Trứng Bông Xốp',
        durationSeconds: 180,
        shortInstruction: 'Whisk vigorously for 3 minutes until pale ivory ribbons hold their peak.',
        detailedInstruction:
          'Use a handheld mixer or frother for 3–4 minutes until the colour lightens to ivory custard cream.',
        proTip: 'Drop a speck in water—when it floats effortlessly, the foam is ready.',
        visualHint: 'Thick, glossy pale-ivory ribbons.',
      },
      {
        stepNumber: 3,
        title: 'Brew Hot Black Coffee Base',
        vietnameseTitle: 'Pha Cà Phê Đen Đậm Đặc',
        durationSeconds: 240,
        shortInstruction: 'Brew 60ml piping-hot dark coffee directly into a small clear cup.',
        detailedInstruction:
          'Drip a concentrated shot of hot coffee so its warmth gently sets the underside of the foam layer.',
        proTip: 'Keep the base coffee unsweetened to balance the custard crown.',
        visualHint: 'Dark aromatic shot steaming in a small clear glass.',
      },
      {
        stepNumber: 4,
        title: 'Float Custard Over Coffee',
        vietnameseTitle: 'Rót Lớp Kem Trứng',
        shortInstruction: 'Spoon the whipped custard gently over the piping-hot coffee.',
        detailedInstruction:
          'Pour slowly along the inner wall of the cup so the frothy sabayon sits neatly in two distinct tiers.',
        proTip: 'Finish with a faint dusting of cocoa powder.',
        visualHint: 'Clean contrast between dark coffee below and golden foam above.',
      },
    ],
  },
  {
    id: 'sea-salt',
    name: 'Huế Sea Salted Coffee (Cà Phê Muối)',
    vietnameseName: 'Cà Phê Muối Cố Đô',
    subtitle: 'Lightly salted cream cap layered atop bold coffee over ice.',
    origin: 'Huế, Central Vietnam',
    difficulty: 'Intermediate',
    prepTime: '3 mins',
    brewTime: '4 mins',
    temperature: '94°C + Chilled Cream',
    headerImage: '/images/hue-salted-coffee.jpg',
    equipment: ['Milk frother', 'Phin filter or kettle', 'Rocks glass'],
    ingredients: [
      { item: 'Chilled Whipping Cream', amount: '50ml' },
      { item: 'Sweetened Condensed Milk', amount: '1.5 tbsp' },
      { item: 'Fine Mineral Sea Salt', amount: '1/4 tsp' },
      { item: 'Brewed Strong Coffee', amount: '60ml' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Prepare Coffee Base',
        vietnameseTitle: 'Pha Cốt Cà Phê',
        durationSeconds: 240,
        shortInstruction: 'Brew 60ml concentrated coffee over 1 tbsp condensed milk.',
        detailedInstruction:
          'Stir gently so the sweetened coffee base is smooth before adding ice.',
        proTip: 'Keep coffee concentrated so flavours stay clear with cream and ice.',
        visualHint: 'Smooth caramel-brown iced base.',
      },
      {
        stepNumber: 2,
        title: 'Whip Salted Cream Cloud',
        vietnameseTitle: 'Đánh Kem Muối',
        durationSeconds: 90,
        shortInstruction: 'Froth cold whipping cream, condensed milk, and sea salt for 60–90 seconds.',
        detailedInstruction:
          'Whip until thick and pourable rather than stiff, allowing the cream to cascade smoothly when sipped.',
        proTip: 'Do not over-whip—pourable velvet texture blends best.',
        visualHint: 'Glossy salted cream dripping smoothly from whisk.',
      },
      {
        stepNumber: 3,
        title: 'Ice & Layer Salted Cream',
        vietnameseTitle: 'Thêm Đá & Rót Kem',
        shortInstruction: 'Fill glass with ice cubes and gently pour the salted cream on top.',
        detailedInstruction:
          'Sip directly from the rim so savoury sea-salt cream meets dark coffee in every mouthful.',
        proTip: 'Avoid stirring right away to enjoy the two-temperature contrast.',
        visualHint: 'Cream cascading gently down through iced dark coffee.',
      },
    ],
  },
  {
    id: 'coconut-coffee',
    name: 'Coastal Coconut Coffee (Cà Phê Cốt Dừa)',
    vietnameseName: 'Cà Phê Cốt Dừa',
    subtitle: 'Silky coconut cream snow contrasted with aromatic dark coffee.',
    origin: 'Coastal Vietnam',
    difficulty: 'Easy',
    prepTime: '4 mins',
    brewTime: '3 mins',
    temperature: 'Chilled Coconut Snow + Hot Shot',
    headerImage: '/images/product-coconut.jpg',
    equipment: ['Blender or tall glass', 'Kettle / Phin', 'Spoon & straw'],
    ingredients: [
      { item: 'Coconut Cream', amount: '60ml' },
      { item: 'Sweetened Condensed Milk', amount: '2 tbsp' },
      { item: 'Crushed Ice', amount: '1.5 cups' },
      { item: 'Concentrated Coffee', amount: '50ml' },
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Prepare Concentrated Coffee',
        vietnameseTitle: 'Pha Cốt Cà Phê',
        durationSeconds: 180,
        shortInstruction: 'Brew a crisp 50ml black coffee concentrate or dissolve instant sachet.',
        detailedInstruction:
          'For quickest everyday joy, our planned Coconut Coffee sachet delivers toasted coconut aroma and coffee balance directly with warm water and ice.',
        proTip: 'Strong coffee aroma keeps coconut creamy rather than overly sweet.',
        visualHint: 'Compact aromatic coffee shot.',
      },
      {
        stepNumber: 2,
        title: 'Blend Coconut Ice Slush',
        vietnameseTitle: 'Xay Cốt Dừa Đá Tuyết',
        durationSeconds: 45,
        shortInstruction: 'Blend coconut cream, condensed milk, and ice for 45 seconds.',
        detailedInstruction:
          'Blend on high until snow-like peaks form, holding a chilled velvety cloud inside your glass.',
        proTip: 'Adjust ice cubes until thick enough to spoon cleanly.',
        visualHint: 'Cool snow-white coconut slushie mound.',
      },
      {
        stepNumber: 3,
        title: 'Marble With Warm Coffee',
        vietnameseTitle: 'Rót Cà Phê Lên Trên',
        shortInstruction: 'Pour coffee slowly over the coconut snow and finish with toasted flakes.',
        detailedInstruction:
          'Watch dark coffee trace delicate marbling ribbons down into the chilled coconut layer.',
        proTip: 'Best enjoyed slowly with a spoon and straw.',
        visualHint: 'Dark roasted swirls through creamy white coconut snow.',
      },
    ],
  },
];

export const BrewingGuidesSection: React.FC<BrewingGuidesSectionProps> = () => {
  const [selectedGuideId, setSelectedGuideId] =
    useState<'phin-sua-da' | 'egg-coffee' | 'sea-salt' | 'coconut-coffee'>('phin-sua-da');
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [timerSecondsLeft, setTimerSecondsLeft] = useState<number | null>(null);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [completedSteps, setCompletedSteps] = useState<Record<string, number[]>>({
    'phin-sua-da': [],
    'egg-coffee': [],
    'sea-salt': [],
    'coconut-coffee': [],
  });

  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const currentGuide = BREWING_GUIDES.find((g) => g.id === selectedGuideId) || BREWING_GUIDES[0];
  const currentStep = currentGuide.steps[activeStepIndex] || currentGuide.steps[0];
  const totalSteps = currentGuide.steps.length;

  useEffect(() => {
    if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    setIsTimerRunning(false);
    setTimerSecondsLeft(currentStep.durationSeconds ?? null);
  }, [selectedGuideId, activeStepIndex, currentStep.durationSeconds]);

  useEffect(() => {
    if (!isTimerRunning || timerSecondsLeft === null) {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      return;
    }

    timerIntervalRef.current = setInterval(() => {
      setTimerSecondsLeft((prev) => {
        if (prev === null || prev <= 1) {
          if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
          setIsTimerRunning(false);
          if (soundEnabled) playCompletionChime();
          confetti({
            particleCount: 40,
            spread: 55,
            origin: { y: 0.7 },
            colors: ['#c5a880', '#9c7e54', '#140d09'],
          });
          markStepCompleted(selectedGuideId, currentStep.stepNumber);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
  }, [isTimerRunning, timerSecondsLeft, soundEnabled, selectedGuideId, currentStep.stepNumber]);

  const markStepCompleted = (guideId: string, stepNum: number) => {
    setCompletedSteps((prev) => {
      const existing = prev[guideId] || [];
      if (existing.includes(stepNum)) return prev;
      return { ...prev, [guideId]: [...existing, stepNum] };
    });
  };

  const formatTimerDigits = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleNextStep = () => {
    markStepCompleted(selectedGuideId, currentStep.stepNumber);
    if (activeStepIndex < totalSteps - 1) {
      setActiveStepIndex((prev) => prev + 1);
    } else {
      confetti({
        particleCount: 80,
        spread: 85,
        origin: { y: 0.6 },
        colors: ['#c5a880', '#9c7e54', '#140d09'],
      });
    }
  };

  return (
    <section id="brewing-guides-section" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 font-sans text-[#140d09]">
      <div className="text-center max-w-3xl mx-auto mb-10 space-y-2.5">
        <span className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#9c7e54] block">
          Ritual Guides · Traditional Recipes
        </span>
        <h2 className="text-3xl sm:text-4xl font-normal text-[#140d09] tracking-tight font-serif">
          Classic Vietnamese Preparation Guides
        </h2>
        <p className="text-sm text-[#4a3f37] font-light leading-relaxed">
          Step-by-step guides with interactive step timers for iconic Vietnamese styles you can appreciate alongside our instant formats.
        </p>
      </div>

      {/* Recipe Tabs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {BREWING_GUIDES.map((guide) => {
          const isSelected = selectedGuideId === guide.id;
          const completedCount = completedSteps[guide.id]?.length || 0;
          const isAllDone = completedCount >= guide.steps.length;

          return (
            <button
              key={guide.id}
              type="button"
              id={`brewing-guide-tab-${guide.id}`}
              onClick={() => {
                setSelectedGuideId(guide.id);
                setActiveStepIndex(0);
              }}
              className={`p-4 border text-left transition-colors flex flex-col justify-between cursor-pointer ${
                isSelected
                  ? 'bg-[#140d09] text-[#fcfbf7] border-[#140d09]'
                  : 'bg-white text-[#140d09] border-[#c5a880]/35 hover:border-[#c5a880]'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span
                  className={`text-[10px] uppercase tracking-[0.16em] font-medium ${
                    isSelected ? 'text-[#c5a880]' : 'text-[#9c7e54]'
                  }`}
                >
                  {guide.difficulty}
                </span>
                {isAllDone && (
                  <span className="flex items-center gap-1 text-[10px] font-medium text-[#c5a880]">
                    <CheckCircle className="w-3 h-3" /> Done
                  </span>
                )}
              </div>

              <div>
                <p className="text-xs sm:text-sm font-serif leading-tight">{guide.name}</p>
                <p
                  className={`text-[11px] italic mt-0.5 truncate ${
                    isSelected ? 'text-[#c5a880]' : 'text-[#6e635d]'
                  }`}
                >
                  {guide.vietnameseName}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-[#c5a880]/20 flex items-center justify-between text-[10px] opacity-80 tabular-nums">
                <span>{guide.brewTime}</span>
                <span>{guide.steps.length} Steps</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Guide Panel */}
      <div className="bg-white border border-[#c5a880]/35 overflow-hidden mb-10">
        <div className="bg-[#140d09] text-[#fcfbf7] p-6 sm:p-8 border-b border-[#c5a880]/25 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-2.5">
            <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-[#c5a880]">
              <span>{currentGuide.origin}</span>
              <span aria-hidden="true">·</span>
              <span>Prep: {currentGuide.prepTime}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Thermometer className="w-3.5 h-3.5" /> {currentGuide.temperature}
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-normal font-serif text-[#fcfbf7]">
              {currentGuide.name}
            </h3>
            <p className="text-xs sm:text-sm text-[#d7cfc7] font-light max-w-2xl">
              {currentGuide.subtitle}
            </p>
          </div>
          <div className="md:col-span-4 aspect-4/3 w-full overflow-hidden border border-[#c5a880]/30 bg-[#1b110c]">
            <OptimizedImage
              src={currentGuide.headerImage}
              alt={`${currentGuide.name} (${currentGuide.origin}) — ${currentGuide.subtitle}`}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Ingredients & Equipment */}
        <div className="p-6 sm:p-8 border-b border-[#c5a880]/25 bg-[#f8f5ee]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2.5">
              <h4 className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#9c7e54] flex items-center gap-1.5">
                <Coffee className="w-4 h-4" /> Ingredients
              </h4>
              <ul className="space-y-1.5 text-xs text-[#140d09]">
                {currentGuide.ingredients.map((ing, idx) => (
                  <li
                    key={idx}
                    className="flex items-start justify-between bg-white p-2.5 border border-[#c5a880]/25"
                  >
                    <span className="font-medium">{ing.item}</span>
                    <span className="text-[#9c7e54] font-medium ml-2 text-right tabular-nums">
                      {ing.amount}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5">
              <h4 className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#9c7e54] flex items-center gap-1.5">
                <Layers className="w-4 h-4" /> Utensils & Equipment
              </h4>
              <ul className="space-y-1.5 text-xs text-[#140d09]">
                {currentGuide.equipment.map((eq, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2 bg-white p-2.5 border border-[#c5a880]/25"
                  >
                    <CheckCircle className="w-3.5 h-3.5 text-[#9c7e54] shrink-0" />
                    <span>{eq}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Stepper & Timer */}
        <div className="p-6 sm:p-8 space-y-8">
          <div className="flex items-center border-b border-[#c5a880]/25 pb-4 overflow-x-auto no-scrollbar gap-2">
            {currentGuide.steps.map((step, idx) => {
              const isCurrent = idx === activeStepIndex;
              const isDone = completedSteps[selectedGuideId]?.includes(step.stepNumber);

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveStepIndex(idx)}
                  className={`flex items-center gap-2 px-3.5 py-2 text-xs font-medium whitespace-nowrap border transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-[#140d09] text-[#c5a880] border-[#140d09]'
                      : isDone
                      ? 'bg-[#f8f5ee] text-[#140d09] border-[#c5a880]'
                      : 'bg-white text-[#5e524b] border-[#c5a880]/30 hover:border-[#140d09]'
                  }`}
                >
                  <span className="tabular-nums">{isDone ? '✓' : `0${step.stepNumber}`}</span>
                  <span>{step.title.split(' ').slice(0, 2).join(' ')}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-[0.2em] text-[#9c7e54] font-medium tabular-nums">
                  Step {currentStep.stepNumber} of {totalSteps}
                </span>
                <span className="text-[#6e635d] italic font-serif">
                  {currentStep.vietnameseTitle}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-normal text-[#140d09] font-serif">
                {currentStep.title}
              </h3>

              <div className="bg-[#f8f5ee] p-5 border border-[#c5a880]/30 space-y-2.5">
                <p className="text-sm font-medium text-[#140d09] leading-snug">
                  {currentStep.shortInstruction}
                </p>
                <p className="text-xs sm:text-sm text-[#4a3f37] font-light leading-relaxed">
                  {currentStep.detailedInstruction}
                </p>
              </div>

              <div className="bg-white border border-[#c5a880]/35 p-4 space-y-1">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#9c7e54]">
                  <Lightbulb className="w-4 h-4" />
                  <span>Preparation Note</span>
                </div>
                <p className="text-xs text-[#4a3f37] font-light leading-relaxed">
                  {currentStep.proTip}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#c5a880]/25">
                <button
                  type="button"
                  onClick={() => activeStepIndex > 0 && setActiveStepIndex((p) => p - 1)}
                  disabled={activeStepIndex === 0}
                  className={`px-4 py-2.5 border text-xs uppercase tracking-[0.16em] flex items-center gap-1.5 transition-colors ${
                    activeStepIndex === 0
                      ? 'text-[#8c827a] border-[#c5a880]/20 cursor-not-allowed'
                      : 'bg-white border-[#c5a880]/40 text-[#140d09] hover:border-[#140d09] cursor-pointer'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" /> Previous
                </button>

                <button
                  type="button"
                  onClick={handleNextStep}
                  className="px-5 py-2.5 bg-[#140d09] hover:bg-[#241812] text-[#c5a880] text-xs uppercase tracking-[0.16em] font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  {activeStepIndex === totalSteps - 1 ? (
                    <>
                      <span>Complete Guide</span>
                      <CheckCircle className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      <span>Next Step ({activeStepIndex + 2}/{totalSteps})</span>
                      <ChevronRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              {currentStep.durationSeconds ? (
                <div className="bg-[#140d09] text-[#fcfbf7] border border-[#c5a880]/40 p-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-[#c5a880]/20 pb-3">
                    <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#c5a880]">
                      <Clock className="w-4 h-4" />
                      <span>Step Timer</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSoundEnabled(!soundEnabled)}
                      className="p-1.5 text-[#c5a880] border border-[#c5a880]/30 cursor-pointer"
                      aria-label={soundEnabled ? 'Mute chime' : 'Enable chime'}
                    >
                      {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  <div className="flex flex-col items-center py-3">
                    <div className="text-4xl font-mono tracking-widest text-[#c5a880] tabular-nums">
                      {timerSecondsLeft !== null ? formatTimerDigits(timerSecondsLeft) : '00:00'}
                    </div>
                    <span className="text-[11px] text-[#c8bfb7] mt-2 text-center font-light">
                      {isTimerRunning
                        ? 'Timer running'
                        : timerSecondsLeft === 0
                        ? 'Step complete'
                        : 'Ready when you begin'}
                    </span>

                    <div className="w-full bg-white/10 h-1.5 mt-4 overflow-hidden">
                      <div
                        className="bg-[#c5a880] h-full transition-all duration-1000"
                        style={{
                          width: `${
                            timerSecondsLeft !== null && currentStep.durationSeconds
                              ? ((currentStep.durationSeconds - timerSecondsLeft) / currentStep.durationSeconds) * 100
                              : 0
                          }%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {isTimerRunning ? (
                      <button
                        type="button"
                        onClick={() => setIsTimerRunning(false)}
                        className="py-2.5 px-3 bg-white/15 hover:bg-white/25 text-[#fcfbf7] text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Pause className="w-4 h-4" /> Pause
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setIsTimerRunning(true)}
                        className="py-2.5 px-3 bg-[#c5a880] hover:bg-[#d8be98] text-[#140d09] font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Play className="w-4 h-4" /> Start
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setIsTimerRunning(false);
                        setTimerSecondsLeft(currentStep.durationSeconds ?? null);
                      }}
                      className="py-2.5 px-3 bg-white/10 hover:bg-white/20 text-[#d7cfc7] text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Reset
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-[#140d09] text-[#fcfbf7] border border-[#c5a880]/40 p-6 text-center space-y-2">
                  <CheckCircle className="w-7 h-7 text-[#c5a880] mx-auto" />
                  <h5 className="text-sm font-serif">Preparation Step</h5>
                  <p className="text-xs text-[#c8bfb7] font-light">
                    Follow the assembly guide above at your own pace.
                  </p>
                </div>
              )}

              <div className="bg-[#f8f5ee] p-4 border border-[#c5a880]/30 space-y-1.5">
                <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#9c7e54] font-medium">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Visual Cue</span>
                </div>
                <p className="text-xs text-[#4a3f37] font-serif italic">
                  &ldquo;{currentStep.visualHint}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
