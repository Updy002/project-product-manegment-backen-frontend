  import Navbar from './Navbar';
  import Footer from './Footer';

  const MainLayout = ({ children }) => {
    return (
      <div className="min-h-screen bg-white text-primary-dark overflow-x-hidden">
        <Navbar />
        <main>
          {children}
        </main>
        <Footer />
      </div>
    );
  };

  export default MainLayout;