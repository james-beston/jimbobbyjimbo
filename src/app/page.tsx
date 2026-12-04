import { GlitchText } from '@/components/global/glitch-text';

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative z-10 space-y-2">
        <h1 className="font-mono text-4xl text-zinc-700 dark:text-zinc-300">
          <GlitchText text="Jimbobbyjimbo" />
        </h1>
        <div className="flex">
          <p className="ml-1.5 rotate-2 font-serif text-lg md:ml-4">Writing into the</p>
          <p className="mt-2 ml-1 -rotate-4 text-lg font-medium text-zinc-500 md:mt-4 md:ml-2">
            void.
          </p>
        </div>
      </div>
      <div className="absolute inset-0 -z-5 h-full w-full bg-black/75 mix-blend-multiply not-dark:hidden" />
      <video
        className="absolute inset-0 -z-10 h-full w-full object-cover object-center motion-reduce:hidden"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/media/jb-bg.webm" type='video/webm; codecs="vp9"' />
      </video>
    </div>
  );
}
