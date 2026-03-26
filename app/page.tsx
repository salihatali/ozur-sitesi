"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Sparkles, Music2, Pause, Flower2, Mail, Star } from "lucide-react";

const reasons = [
  "Gülüşün bütün günümü yumuşatıyor.",
  "Yanımdayken dünya daha sakin geliyor.",
  "Seninle her şey daha anlamlı.",
  "Kalbimdeki yerin hep çok özel.",
  "Seni kırdığım için gerçekten çok üzgünüm.",
  "Bu kez söz değil, emek verip kalbimi göstermek istedim.",
];

const memories = [
  "İlk uzun sohbetimiz",
  "Birlikte en çok güldüğümüz an",
  "Sana bir şey anlatırken gözlerinin parlaması",
  "Sadece senin anlayabildiğin küçük huylarım",
];

function FloatingHearts() {
  const hearts = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => ({
        id: i,
        left: `${6 + ((i * 11) % 88)}%`,
        duration: 5 + (i % 5),
        delay: (i % 6) * 0.35,
        size: 12 + (i % 4) * 6,
      })),
    []
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ y: 40, opacity: 0, scale: 0.7 }}
          animate={{ y: -520, opacity: [0, 1, 1, 0], scale: [0.7, 1, 1, 0.9] }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: "easeInOut",
          }}
          className="absolute bottom-[-40px]"
          style={{ left: heart.left }}
        >
          <Heart
            style={{ width: heart.size, height: heart.size }}
            className="fill-rose-300 text-rose-300/90 drop-shadow"
          />
        </motion.div>
      ))}
    </div>
  );
}

function FlowerBurst() {
  const flowers = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        x: (i % 6) * 18 - 45,
        y: Math.floor(i / 6) * 18 - 10,
        rotate: i * 23,
      })),
    []
  );

  return (
    <div className="relative flex h-60 w-60 items-center justify-center">
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="absolute h-20 w-20 rounded-full bg-white/60 blur-2xl"
      />

      {flowers.map((flower, index) => (
        <motion.div
          key={flower.id}
          initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
          animate={{ x: flower.x, y: flower.y, opacity: 1, scale: 1, rotate: flower.rotate }}
          transition={{ duration: 0.9, delay: index * 0.04, type: "spring", stiffness: 120 }}
          className="absolute"
        >
          <Flower2 className="h-9 w-9 text-pink-300 drop-shadow-lg" />
        </motion.div>
      ))}

      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.45, duration: 0.6 }}
        className="z-10 flex h-24 w-24 items-center justify-center rounded-full border border-white/40 bg-white/25 backdrop-blur-xl shadow-2xl"
      >
        <Heart className="h-11 w-11 fill-rose-400 text-rose-400" />
      </motion.div>
    </div>
  );
}

function TypeLine({ text }: { text: string }) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55 }}
      className="text-center text-base leading-7 text-white/90 md:text-lg"
    >
      {text}
    </motion.p>
  );
}

export default function RomanticApologyPage() {
  const [step, setStep] = useState(0);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const nextStep = () => setStep((prev) => Math.min(prev + 1, 3));

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (audio.paused) {
        audio.currentTime = 0;
        await audio.play();
      } else {
        audio.pause();
      }
    } catch (error) {
      console.error("Müzik başlatılamadı:", error);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePlay = () => setMusicOn(true);
    const handlePause = () => setMusicOn(false);
    const handleEnded = () => setMusicOn(false);

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("ended", handleEnded);
    };
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-rose-500 via-pink-500 to-fuchsia-600 text-white">
      <audio ref={audioRef} loop preload="auto">
        <source src="/music.mp3" type="audio/mpeg" />
        Tarayıcın bu ses dosyasını desteklemiyor.
      </audio>

      <FloatingHearts />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.22),_transparent_30%),radial-gradient(circle_at_bottom,_rgba(255,255,255,0.14),_transparent_35%)]" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-6 flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-4 py-2 backdrop-blur-md"
        >
          <Sparkles className="h-4 w-4" />
          <span className="text-sm md:text-base">Senin için hazırladığım küçük bir sürpriz</span>
        </motion.div>

        <button
          onClick={toggleMusic}
          className="absolute right-5 top-5 flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur-md transition hover:bg-white/15"
        >
          {musicOn ? <Pause className="h-4 w-4" /> : <Music2 className="h-4 w-4" />}
          {musicOn ? "Müziği Durdur" : "Müziği Aç"}
        </button>

        <div className="grid w-full items-center gap-8 md:grid-cols-2">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="step0"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.45 }}
                className="rounded-[2rem] border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur-xl"
              >
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-white/15">
                  <Mail className="h-10 w-10" />
                </div>
                <h1 className="mb-4 text-4xl font-bold md:text-5xl">Bir şey söylemem gerekiyor...</h1>
                <p className="mb-6 text-base leading-7 text-white/85 md:text-lg">
                  Seni kırdım. Bunun bende bıraktığı şey sadece pişmanlık değil; seni ne kadar çok sevdiğimi daha da net hissetmek oldu.
                </p>
                <p className="mb-8 text-white/75">
                  Bu yüzden kuru bir özür yerine, kalbimi biraz daha görünür yapacak bir sürpriz hazırladım.
                </p>
                <button
                  onClick={nextStep}
                  className="rounded-full bg-white px-6 py-3 font-semibold text-rose-600 transition hover:scale-[1.02]"
                >
                  Mektubu Aç
                </button>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.45 }}
                className="rounded-[2rem] border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur-xl"
              >
                <h2 className="mb-5 text-3xl font-bold md:text-4xl">Özür Dilerim Güzelim</h2>
                <div className="space-y-4 text-white/90">
                  <TypeLine text="Beni affetmen gerektiğini söyleyemem, ama ne kadar üzgün olduğumu bilmeni istiyorum." />
                  <TypeLine text="Seni kırmak, yapmak isteyeceğim en son şeydi." />
                  <TypeLine text="Benim için ne kadar değerli olduğunu bazen söylemek yetmiyor; doğru davranmam gerekiyor." />
                  <TypeLine text="Bu sayfa da bunun küçük bir kanıtı olsun istedim." />
                </div>
                <button
                  onClick={nextStep}
                  className="mt-8 rounded-full border border-white/30 bg-white/10 px-6 py-3 font-semibold transition hover:bg-white/20"
                >
                  Bir Şey Daha Var
                </button>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -18 }}
                transition={{ duration: 0.45 }}
                className="rounded-[2rem] border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur-xl"
              >
                <div className="mb-4 flex items-center gap-3">
                  <Star className="h-6 w-6" />
                  <h2 className="text-3xl font-bold md:text-4xl">Seni Neden Çok Seviyorum</h2>
                </div>
                <div className="grid gap-3">
                  {reasons.map((item, i) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3"
                    >
                      {item}
                    </motion.div>
                  ))}
                </div>
                <button
                  onClick={nextStep}
                  className="mt-8 rounded-full bg-white px-6 py-3 font-semibold text-rose-600 transition hover:scale-[1.02]"
                >
                  Son Sürpriz
                </button>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
                className="rounded-[2rem] border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur-xl"
              >
                <h2 className="mb-5 text-3xl font-bold md:text-4xl">Kalbimdeki Yerini Hiçbir Şey Değiştirmiyor</h2>
                <p className="mb-6 text-base leading-7 text-white/90 md:text-lg">
                  Hata yaptım. Ama seni sevmekten bir an bile vazgeçmedim. Bunu telafi etmek için daha dikkatli, daha anlayışlı ve sana daha iyi gelen biri olmak istiyorum.
                </p>
                <div className="mb-6 rounded-3xl border border-white/15 bg-white/10 p-5">
                  <p className="mb-4 text-sm uppercase tracking-[0.25em] text-white/60">Bizden küçük anlar</p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {memories.map((memory, i) => (
                      <motion.div
                        key={memory}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.09 }}
                        className="rounded-2xl bg-white/10 px-4 py-3"
                      >
                        {memory}
                      </motion.div>
                    ))}
                  </div>
                </div>
                <div className="rounded-3xl border border-rose-200/30 bg-white/15 p-5 text-center shadow-lg">
                  <p className="text-xl font-semibold md:text-2xl">Seni çok seviyorum.</p>
                  <p className="mt-2 text-white/85">Beni affetmen biraz zaman alsa da beklerim. Çünkü sen buna değersin.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex min-h-[420px] items-center justify-center rounded-[2rem] border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-xl"
          >
            {step < 3 ? (
              <FlowerBurst />
            ) : (
              <div className="w-full max-w-md">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-[2rem] border border-white/20 bg-white/10 p-6 text-center"
                >
                  <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-white/15">
                    <Heart className="h-10 w-10 fill-rose-300 text-rose-300" />
                  </div>
                  <p className="text-sm uppercase tracking-[0.35em] text-white/60">Minik Not</p>
                  <h3 className="mt-3 text-2xl font-bold">Bir Şans Daha?</h3>
                  <p className="mt-4 leading-7 text-white/85">
                    Bu siteyi sadece sana bir şey göstermek için yaptım: özrüm geçici değil, ciddiyim.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">Daha dikkatli olacağım</span>
                    <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">Daha çok dinleyeceğim</span>
                    <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">Seni daha çok mutlu edeceğim</span>
                  </div>
                </motion.div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
