import { motion } from 'framer-motion';
import { Package, ShieldCheck, BarChart3, Mail, ChevronRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';

// Animation Configs
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const Home = () => {
  return (
    <div className="w-full bg-white text-slate-900 selection:bg-purple-500 selection:text-white">
      
      {/* 1. HERO SECTION */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 bg-gradient-to-b from-slate-950 via-slate-900 to-white text-white px-4 sm:px-6">
        {/* Background Glow Effect */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

        <div className="max-w-5xl mx-auto text-center z-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <span className="px-4 py-2 rounded-full bg-slate-800/60 border border-slate-700 text-sm font-medium text-blue-400 inline-block mb-6 backdrop-blur-sm">
              🚀 Kuso dhowaaw 
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tight mb-8 leading-tight"
          >
            Maamul Alaabtaada <br />
            <span className="bg-gradient-to-r from-blue-500 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
              Si Fudud & Casri ah
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto mb-10 font-light leading-relaxed"
          >
            Nidaamka ugu fiican ee lagu maamulo bakhaarkaaga, alaabta, iyo sahayda adigoo isticmaalaya teknoolojiyad sare, ammaan buuxa, iyo xog dhan walba ka hufan.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a href="/login" className="group bg-blue-600 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:bg-purple-600 shadow-lg shadow-blue-600/20 transition-all duration-300">
              Bilow Isticmaalka <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform"/>
            </a>
            <a href="#about" className="text-slate-400 hover:text-white font-medium px-6 py-4 transition-colors">
              Baro Wax Badan
            </a>
          </motion.div>
        </div>
      </section>


     {/* 2. ABOUT SECTION */}
    <section id="about" className="py-20 sm:py-32 px-4 sm:px-6 bg-slate-950 text-white overflow-hidden">
  <div className="max-w-6xl mx-auto">
    {/* Header-ka About */}
    <div className="mb-20">
      <h2 className="text-sm font-bold text-blue-500 uppercase tracking-[0.2em] mb-4">Waa maxay PMS Pro?</h2>
      <h3 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tight leading-tight">
        Nidaamka beddelaya <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">
          maamulka ganacsigaaga.
        </span>
      </h3>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      {[
        { title: "Maamulka Alaabta", desc: "Waxaad si fudud u diiwaan gelin kartaa, ula socon kartaa, una tirtiri kartaa alaabtaada. Xogtaada waa mid sax ah oo had iyo jeer kuu diyaar ah." },
        { title: "Falanqayn & Warbixin", desc: "Hel garaafyo iyo warbixino muujinaya dhaqdhaqaaqa alaabtaada. Ogow waxa gadmay, waxa baahan, iyo waxa kuu qorshaysan." },
      ].map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          whileHover={{ borderColor: "#8b5cf6" }} // Purple border on hover
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.1 }}
          className="p-10 bg-slate-900 rounded-[2rem] border border-slate-800 transition-colors"
        >
          <h4 className="text-2xl font-bold mb-4">{item.title}</h4>
          <p className="text-slate-400 leading-relaxed text-lg">{item.desc}</p>
        </motion.div>
      ))}
    </div>
  </div>
</section>
      {/* 3. PRODUCTS / SERVICES SECTION */}
      <section id="products" className="py-20 sm:py-32 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <span className="text-sm font-bold tracking-widest text-blue-600 uppercase block mb-3">Maxaan Qabanaa?</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Adeegyada aan kuu hayno</h2>
          </motion.div>
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8"
        >
          {[
            { title: 'Maamulka Alaabta', desc: 'Ku dar, tirtir, ama wax ka bedel alaabtaada si fudud adoo ka helaya meel qura.', icon: <Package/> },
            { title: 'Qaybaha (Categories)', desc: 'U qaybi alaabtaada heerar iyo noocyo kala duwan si loo fududeeyo raadinta.', icon: <BarChart3/> },
            { title: 'Sahaminta (Suppliers)', desc: 'La soco shirkadaha ama dadka kuu keena alaabta si aad u maamusho xiriirka.', icon: <ArrowUpRight/> }
          ].map((item, i) => (
            <motion.div 
              key={i} 
              variants={fadeInUp}
              whileHover={{ y: -10 }}
              className="p-8 border border-slate-100 bg-white rounded-3xl shadow-sm hover:shadow-2xl transition-all cursor-pointer relative overflow-hidden group"
            >
              <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center mb-6 group-hover:bg-purple-600 transition-colors">
                {item.icon}
              </div>
              <h4 className="text-2xl font-bold mb-3 text-slate-900">{item.title}</h4>
              <p className="text-slate-500 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 4. CONTACT SECTION */}
     <section id="contact" className="py-16 sm:py-20 px-4 sm:px-6 bg-slate-900 text-white">
  <div className="max-w-5xl mx-auto bg-gradient-to-br from-purple-900 to-slate-900 p-8 md:p-12 rounded-2xl shadow-xl">
    <div className="grid md:grid-cols-2 gap-12">
      {/* Contact Form */}
      <div>
        <h3 className="text-2xl font-bold mb-6">Contact Form</h3>
        <form className="space-y-4">
          <input type="text" placeholder="Name" className="w-full p-3 rounded bg-slate-800 border-none" />
          <input type="email" placeholder="Email" className="w-full p-3 rounded bg-slate-800 border-none" />
          <textarea placeholder="Description" rows="3" className="w-full p-3 rounded bg-slate-800 border-none"></textarea>
          <button className="w-full bg-blue-600 py-3 rounded font-bold hover:bg-blue-700 transition-all">Submit</button>
        </form>
      </div>

      {/* Contact Info */}
      <div>
        <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
        <div className="space-y-6">
          <div>
            <p className="text-purple-400 text-sm">Email</p>
            <p className="break-words">sumayaupdyrizak@gmail.com</p>
          </div>
          <div>
            <p className="text-purple-400 text-sm">Phone</p>
            <p>+252-613-95-52-50</p>
          </div>
          <div>
            <p className="text-purple-400 text-sm">Location</p>
            <p>Mogadishu Somalia, Kahda, 2aad</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

    </div>
  );
};

export default Home;