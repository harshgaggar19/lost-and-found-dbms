import { Routes, Route } from 'react-router-dom';
import { SignInPage, SignUpPage } from './pages/Auth';
import Home from './pages/Home';
import Browse from './pages/Browse';
import AddItem from './pages/AddItem';
import MyListings from './pages/MyListings';
import Layout from './components/Layout';
import { SignedIn, SignedOut } from '@clerk/clerk-react';
import EditItem from './pages/EditItem';
import ItemDetail from './pages/ItemDetails';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/browse" element={<Browse />} />
        <Route path="/browse/:id" element={<ItemDetail />} />
        <Route path="/sign-in/*" element={<SignInPage />} />
        <Route path="/sign-up/*" element={<SignUpPage />} />

        {/* Protected Routes */}
        <Route path="/add-item" element={<SignedIn><AddItem /></SignedIn>} />
        <Route path="/my-listings" element={<SignedIn><MyListings /></SignedIn>} />
        <Route path="/edit-item/:id" element={<SignedIn><EditItem /></SignedIn>} />

        <Route path="*" element={
          <main className="text-center py-20">
            <h1 className="text-4xl font-bold">404 - Not Found</h1>
          </main>
        }/>
      </Routes>
    </Layout>
  );
}

export default App;