import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAllItems } from '../api';
import ItemCard from '../components/ItemCard';
import { Search, PackageSearch, AlertTriangle } from 'lucide-react';

// A simple Skeleton Card component for the loading state
const SkeletonCard = () => (
  <div className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
    <div className="w-full h-48 bg-slate-200"></div>
    <div className="p-4">
      <div className="h-6 w-3/4 bg-slate-200 rounded mb-2"></div>
      <div className="h-4 w-full bg-slate-200 rounded mb-4"></div>
      <div className="h-4 w-1/2 bg-slate-200 rounded"></div>
    </div>
  </div>
);

const Browse = () => {
  const [items, setItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  // Effect to fetch initial data
  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await getAllItems();
        setItems(response.data);
      } catch (err) {
        console.error("Fetch error:", err);
        setError('Failed to fetch items. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

  // Effect to handle filtering and sorting whenever dependencies change
  useEffect(() => {
    let processedItems = [...items];

    // Apply search filter
    if (searchTerm) {
      processedItems = processedItems.filter(item =>
        item.item_name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply sorting
    processedItems.sort((a, b) => {
      const dateA = new Date(a.created_at);
      const dateB = new Date(b.created_at);
      return sortBy === 'newest' ? dateB - dateA : dateA - dateB;
    });

    setFilteredItems(processedItems);
  }, [items, searchTerm, sortBy]);


  if (error) {
    return (
      <div className="text-center py-20 flex flex-col items-center">
        <AlertTriangle className="w-16 h-16 text-red-400 mb-4" />
        <h2 className="text-2xl font-semibold text-slate-700 mb-2">Oops! Something went wrong.</h2>
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4">
      {/* Header and Controls */}
      <div className="bg-white p-6 rounded-lg shadow-sm mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Browse Found Items</h1>
        <p className="text-slate-500 mt-1">
          Look through items reported by the community. Use the search to find what you're looking for.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row gap-4">
          {/* Search Input */}
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by item name..."
              className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          {/* Sort Dropdown */}
          <div className="relative">
             <select
              className="w-full sm:w-48 appearance-none bg-white border border-slate-300 rounded-lg py-3 px-4 pr-8 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="newest">Sort by: Newest</option>
              <option value="oldest">Sort by: Oldest</option>
            </select>
          </div>
        </div>
      </div>

      {/* Items Grid or Loading/Empty State */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-slate-50 rounded-lg">
          <PackageSearch className="mx-auto h-16 w-16 text-slate-400 mb-4" />
          <h2 className="text-2xl font-semibold text-slate-700 mb-2">
            {searchTerm ? 'No items match your search' : 'No items have been listed yet'}
          </h2>
          <p className="text-slate-500 mb-6">
            {searchTerm ? 'Try a different search term.' : 'Be the first to help someone out!'}
          </p>
          <Link to="/add-item" className="bg-indigo-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:bg-indigo-700 transition-colors duration-300">
            List a Found Item
          </Link>
        </div>
      )}
    </div>
  );
};

export default Browse;