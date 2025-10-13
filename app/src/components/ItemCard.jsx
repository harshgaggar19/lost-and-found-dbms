import { MapPin, Tag, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const ItemCard = ({ item }) => {
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <Link to={`/browse/${item.id}`} className="block group">
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl">
      <img 
        src={item.image_url || 'https://via.placeholder.com/400x250/E2E8F0/4A5568?text=No+Image'} 
        alt={item.item_name}
        className="w-full h-48 object-cover" 
      />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 truncate">{item.item_name}</h3>
        <p className="text-gray-600 text-sm mb-4 h-10 overflow-hidden">{item.description}</p>
        <div className="space-y-2 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <MapPin size={16} className="text-indigo-500" />
            <span>{item.location_found}</span>
          </div>
          {item.category && (
            <div className="flex items-center gap-2">
              <Tag size={16} className="text-indigo-500" />
              <span>{item.category}</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <Calendar size={16} className="text-indigo-500" />
            <span>Found on: {formatDate(item.found_date)}</span>
          </div>
        </div>
      </div>
    </div>
    </Link>
  );
};

export default ItemCard;