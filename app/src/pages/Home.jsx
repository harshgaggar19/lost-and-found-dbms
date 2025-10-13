import { Link } from 'react-router-dom';
import { Search, PlusCircle, UserCheck, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

// A simple SVG graphic component for the hero section
const HeroGraphic = () => (
  <svg viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <path d="M496 240H312C298.7 240 288 250.7 288 264V448C288 461.3 298.7 472 312 472H496C509.3 472 520 461.3 520 448V264C520 250.7 509.3 240 496 240Z" fill="url(#paint0_linear_101_2)" stroke="#E2E8F0" strokeWidth="4"/>
    <path d="M224 64H40C26.75 64 16 74.75 16 88V272C16 285.3 26.75 296 40 296H224C237.3 296 248 285.3 248 272V88C248 74.75 237.3 64 224 64Z" fill="url(#paint1_linear_101_2)" stroke="#E2E8F0" strokeWidth="4"/>
    <path d="M160 320H40C26.75 320 16 330.7 16 344V448C16 461.3 26.75 472 40 472H160C173.3 472 184 461.3 184 448V344C184 330.7 173.3 320 160 320Z" fill="url(#paint2_linear_101_2)" stroke="#E2E8F0" strokeWidth="4"/>
    <defs>
      <linearGradient id="paint0_linear_101_2" x1="288" y1="240" x2="520" y2="472" gradientUnits="userSpaceOnUse">
        <stop stopColor="#6366F1"/>
        <stop offset="1" stopColor="#8B5CF6"/>
      </linearGradient>
      <linearGradient id="paint1_linear_101_2" x1="16" y1="64" x2="248" y2="296" gradientUnits="userSpaceOnUse">
        <stop stopColor="#A78BFA"/>
        <stop offset="1" stopColor="#C4B5FD"/>
      </linearGradient>
      <linearGradient id="paint2_linear_101_2" x1="16" y1="320" x2="184" y2="472" gradientUnits="userSpaceOnUse">
        <stop stopColor="#EC4899"/>
        <stop offset="1" stopColor="#F472B6"/>
      </linearGradient>
    </defs>
  </svg>
);

const Home = () => {
  const features = [
    {
      icon: <Search className="w-8 h-8 text-indigo-500" />,
      title: "Search with Ease",
      description: "Quickly browse through a collection of all found items reported by the community.",
    },
    {
      icon: <PlusCircle className="w-8 h-8 text-indigo-500" />,
      title: "Report and Help",
      description: "Found something? Create a listing in seconds to help it find its way back home.",
    },
    {
      icon: <UserCheck className="w-8 h-8 text-indigo-500" />,
      title: "Manage Your Finds",
      description: "Easily view, edit, or remove the items you've reported once they are claimed.",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="space-y-24 md:space-y-32 overflow-hidden">
      {/* Hero Section */}
      <section className="pt-12 md:pt-16">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            className="text-center md:text-left"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.h1
              className="text-4xl md:text-6xl font-extrabold text-slate-800 leading-tight mb-6"
              variants={itemVariants}
            >
              Lost Something? <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-500">
                Find It Here.
              </span>
            </motion.h1>
            <motion.p
              className="text-lg text-slate-600 max-w-lg mx-auto md:mx-0 mb-8"
              variants={itemVariants}
            >
              The central place to report items you've found and search for things you've lost. Let's help each other reconnect with our belongings.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row justify-center md:justify-start gap-4"
              variants={itemVariants}
            >
              <Link
                to="/browse"
                className="bg-indigo-600 text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-indigo-700 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
              >
                Browse Found Items <ArrowRight size={20} />
              </Link>
              <Link
                to="/add-item"
                className="bg-white text-indigo-600 font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-slate-100 transition-all duration-300 transform hover:scale-105 border border-slate-200"
              >
                Report an Item
              </Link>
            </motion.div>
          </motion.div>
          <motion.div
            className="max-w-md mx-auto md:max-w-full"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "backOut" }}
          >
            <HeroGraphic />
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="text-center pb-12 md:pb-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            How It Works
          </h2>
          <p className="text-slate-500 mb-12 max-w-2xl mx-auto">
            A simple, community-driven process to reunite people with their lost property.
          </p>
          <motion.div
            className="grid md:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={containerVariants}
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
                variants={itemVariants}
              >
                <div className="bg-indigo-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  {feature.icon}
                </div>
                <h3 className="font-bold text-xl mb-3 text-slate-800">{feature.title}</h3>
                <p className="text-slate-600">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;