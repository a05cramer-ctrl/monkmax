import { useState } from 'react'
import monkeyImg from './hf_20260216_094351_7c7271f8-3730-46aa-b2e4-027b3c05b9ee.png'
import bannerImg from './hf_20260216_111442_96e7f3be-910e-4df7-b2f2-4dd01a9b31d4.png'

const CONTRACT_ADDRESS = 'voG1QswLzrFac3bsvfeKxSCztXLZzyCcnLtLidxpump'

const maxxingMethods = [
  {
    title: 'Banana Diet Maxxing',
    description: 'Scientifically proven to increase alpha energy.',
  },
  {
    title: 'Jawline Maxxing',
    description: 'Chewing coconuts daily for giga-chimp definition.',
  },
  {
    title: 'Fur Grooming Protocol',
    description: 'Shine like a rainforest king.',
  },
  {
    title: 'Dominance Posture Training',
    description: 'Sit tall. Look lethal.',
  },
  {
    title: 'Tree Climbing Cardio',
    description: 'Cardio but make it primal.',
  },
]

const whyPoints = [
  'First memecoin dedicated to aesthetic ascension',
  'Powered by primal energy',
  '100% organic jungle-grade tokenomics',
  'No utility. Only dominance.',
]

function App() {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(CONTRACT_ADDRESS)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-white text-black overflow-x-hidden">

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-16">
        {/* Banner image */}
        <div className="w-full max-w-5xl mx-auto mb-8 animate-ink">
          <img
            src={bannerImg}
            alt="MonkeyMaxxer banner"
            className="w-full h-auto"
          />
        </div>

        <div className="text-center max-w-3xl mx-auto animate-fade-up">
          <p className="text-lg md:text-xl text-neutral-500 mb-4 font-body tracking-wide uppercase">
            Ascend Your Primal Aesthetic
          </p>

          <div className="inline-block px-5 py-2 border-2 border-black bg-black text-white font-bold text-lg tracking-wider mb-8">
            $MONGMAX
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center" style={{ animationDelay: '0.2s' }}>
            <a
              href="#"
              className="px-8 py-4 bg-black text-white font-bold text-lg tracking-wide hover:bg-neutral-800 transition-all hover:scale-105"
            >
              Buy MongMax
            </a>
            <a
              href="#maxxing"
              className="px-8 py-4 border-2 border-black text-black font-bold text-lg tracking-wide hover:bg-black hover:text-white transition-all hover:scale-105"
            >
              Begin Looksmaxxing
            </a>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-4xl mx-auto border-t-2 border-black" />

      {/* Maxxing Methods Section */}
      <section id="maxxing" className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl font-black text-center mb-3 tracking-tight">
            Maxxing Methods
          </h2>
          <p className="text-neutral-500 text-center mb-16 text-lg font-body">
            The only protocol that matters.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {maxxingMethods.map((method, i) => (
              <div
                key={i}
                className="group p-6 border-2 border-black bg-white hover:bg-black hover:text-white transition-all duration-300 hover:scale-[1.03] hover:-rotate-1 cursor-default"
              >
                <h3 className="font-display font-bold text-xl mb-2 tracking-tight">
                  {method.title}
                </h3>
                <p className="text-neutral-500 group-hover:text-neutral-300 text-sm font-body">
                  {method.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-4xl mx-auto border-t-2 border-black" />

      {/* Why MonkeyMaxxer Section */}
      <section className="py-24 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-display text-4xl md:text-5xl font-black text-center mb-3 tracking-tight">
            Why MonkeyMaxxer?
          </h2>
          <p className="text-neutral-500 text-center mb-16 text-lg font-body">
            We're not like other memecoins. We're different.
          </p>

          <div className="flex flex-col items-center gap-6 max-w-2xl mx-auto">
            {whyPoints.map((point, i) => (
              <div
                key={i}
                className="w-full text-center py-5 px-6 border-2 border-black font-display font-bold text-lg md:text-xl tracking-tight hover:bg-black hover:text-white transition-all cursor-default"
              >
                {point}
              </div>
            ))}
          </div>

          {/* Mascot below */}
          <div className="flex justify-center mt-16">
            <img
              src={monkeyImg}
              alt="MonkeyMaxxer mascot"
              className="w-48 md:w-64 h-auto"
            />
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-4xl mx-auto border-t-2 border-black" />

      {/* Footer */}
      <footer className="py-12 px-4">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-display font-black text-xl tracking-tight">MonkeyMaxxer &copy;</p>
            <p className="text-neutral-400 text-sm italic font-body">
              Reject Modernity. Embrace Monkey.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="px-4 py-2 border-2 border-black font-bold text-sm hover:bg-black hover:text-white transition-colors"
            >
              {copied ? 'Copied!' : 'Copy CA'}
            </button>
            <a
              href="https://x.com/monkeymaxxer"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 border-2 border-black font-bold text-sm hover:bg-black hover:text-white transition-colors"
            >
              Twitter
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
