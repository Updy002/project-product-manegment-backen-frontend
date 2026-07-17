import { Package } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white py-16 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
        <div className="col-span-2">
          <div className="flex items-center gap-2 text-2xl font-black mb-4">
            <Package className="text-blue-500" /> PMS Pro
          </div>
          <p className="text-slate-400 max-w-sm">
            Nidaamka ugu horreeya ee maamulka bakhaarkaaga oo leh teknoolojiyad casri ah iyo qaab ammaan ah.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-4 text-purple-400">Links</h4>
          <ul className="space-y-2 text-slate-400">
            <li><a href="#home" className="hover:text-blue-400">Home</a></li>
            <li><a href="#about" className="hover:text-blue-400">About</a></li>
            <li><a href="#products" className="hover:text-blue-400">Products</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4 text-purple-400">Contact</h4>
          <p className="text-slate-400">Mogadishu, Somalia</p>
          <p className="text-blue-400">info@pmspro.com</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
        &copy; 2026 PMS Pro. Dhammaan xuquuqaha waa dhowrsan yihiin.
      </div>
    </footer>
  );
};

export default Footer;