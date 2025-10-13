// client/src/pages/ItemDetail.jsx
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getItemById } from '../api';
import { MapPin, Tag, Calendar, ArrowLeft } from 'lucide-react';

const ItemDetail = () => {
    const { id } = useParams();
    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchItem = async () => {
            try {
                const response = await getItemById(id);
                setItem(response.data);
            } catch (err) {
                console.log(err)
                setError('Could not fetch item details. It may have been removed.');
            } finally {
                setLoading(false);
            }
        };
        fetchItem();
    }, [id]);
    
    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric', month: 'long', day: 'numeric',
        });
    };

    if (loading) return <div className="text-center py-20">Loading item...</div>;
    if (error) return <div className="text-center py-20 text-red-500">{error}</div>;
    if (!item) return <div className="text-center py-20">Item not found.</div>;

    return (
        <div>
            <Link to="/browse" className="inline-flex items-center gap-2 text-indigo-600 hover:underline mb-6">
                <ArrowLeft size={20} />
                Back to all items
            </Link>

            <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg">
                <div className="grid md:grid-cols-2 gap-8">
                    {/* Image Column */}
                    <div>
                         <img 
                            src={item.image_url || 'https://via.placeholder.com/600x400/E2E8F0/4A5568?text=No+Image'} 
                            alt={item.item_name}
                            className="w-full h-auto object-cover rounded-lg shadow-md"
                        />
                    </div>

                    {/* Details Column */}
                    <div className="flex flex-col">
                        <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">{item.item_name}</h1>
                        <p className="text-slate-600 mb-6">{item.description || 'No description provided.'}</p>
                        
                        <div className="mt-auto space-y-4 pt-6 border-t">
                             <div className="flex items-center gap-3 text-lg">
                                <MapPin size={24} className="text-indigo-500" />
                                <div>
                                    <span className="font-semibold">Location Found:</span>
                                    <p className="text-slate-700">{item.location_found}</p>
                                </div>
                            </div>
                            {item.category && (
                                <div className="flex items-center gap-3 text-lg">
                                    <Tag size={24} className="text-indigo-500" />
                                    <div>
                                        <span className="font-semibold">Category:</span>
                                        <p className="text-slate-700">{item.category}</p>
                                    </div>
                                </div>
                            )}
                            <div className="flex items-center gap-3 text-lg">
                                <Calendar size={24} className="text-indigo-500" />
                                <div>
                                    <span className="font-semibold">Date Found:</span>
                                    <p className="text-slate-700">{formatDate(item.found_date)}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ItemDetail;