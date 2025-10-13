import Header from './Header';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <Header />
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
      <footer className="bg-slate-800 text-white text-center p-4 mt-8">
         <p>&copy; 2025 Lost & Found. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Layout;