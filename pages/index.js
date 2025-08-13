import Head from 'next/head'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Features from '../components/Features'

export default function Home() {
  return (
    <>
      <Head>
        <title>Influence OS — AI Personal Branding</title>
        <meta
          name="description"
          content="AI assistant for LinkedIn content generation and scheduling"
        />
      </Head>
      <div className="min-h-screen relative overflow-hidden flex flex-col">
        {/* decorative blobs */}
        <div className="blob w-96 h-96 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 left-[-80px] top-[-80px] absolute"></div>
        <div className="blob w-80 h-80 rounded-full bg-gradient-to-r from-pink-500 to-indigo-600 right-[-60px] bottom-[-60px] absolute animation-delay-2000"></div>

        <Header />
        <main className="container mx-auto px-6 py-12 flex-grow">
          <Hero />
          <Features />
        </main>

        {/* Footer */}
        <footer className="py-6 text-center relative z-10">
          <p className="text-lg inline-block relative footer-glow after:content-[''] after:block after:w-0 after:h-[2px] after:bg-white after:transition-all after:duration-500 hover:after:w-full">
            © 2025 Powered by Influence OS
          </p>
        </footer>

        {/* Glow Animation Styles */}
        <style jsx>{`
          @keyframes glow {
            0% {
              text-shadow: 0 0 5px #ffffff, 0 0 10px #ffffff,
                0 0 20px #4f46e5, 0 0 30px #4f46e5, 0 0 40px #4f46e5;
            }
            50% {
              text-shadow: 0 0 10px #ffffff, 0 0 20px #ffffff,
                0 0 30px #6366f1, 0 0 40px #6366f1, 0 0 50px #6366f1;
            }
            100% {
              text-shadow: 0 0 5px #ffffff, 0 0 10px #ffffff,
                0 0 20px #4f46e5, 0 0 30px #4f46e5, 0 0 40px #4f46e5;
            }
          }

          .footer-glow {
            color: white;
            animation: glow 2s infinite alternate;
          }
        `}</style>
      </div>
    </>
  )
}
