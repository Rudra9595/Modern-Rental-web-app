import ListingCard from '@/components/ListingCard';
import { createServerClient } from '@/lib/supabase-server';
import { Search } from 'lucide-react';

// Sample fallback listings shown when DB is empty
const sampleListings = [
  {
    id: '1',
    title: 'Cozy Cottage in the Woods',
    description: 'A charming 1-bedroom cottage perfect for a peaceful retreat nestled among towering pines.',
    price: 120,
    location: 'Aspen, CO',
    image_url: 'https://images.unsplash.com/photo-1502672260264-1aa1defebb48?w=600',
  },
  {
    id: '2',
    title: 'Modern Downtown Loft',
    description: 'Stylish open-concept loft in the heart of the city with stunning skyline views.',
    price: 180,
    location: 'San Francisco, CA',
    image_url: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600',
  },
  {
    id: '3',
    title: 'Beachfront Bungalow',
    description: 'Steps from the sand with ocean views. BBQ, beach chairs, and umbrella included.',
    price: 220,
    location: 'Miami, FL',
    image_url: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600',
  },
  {
    id: '4',
    title: 'Mountain View Cabin',
    description: 'Rustic cabin with panoramic mountain views, hot tub, and stargazing deck.',
    price: 150,
    location: 'Breckenridge, CO',
    image_url: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=600',
  },
  {
    id: '5',
    title: 'Vineyard Estate Suite',
    description: 'Luxurious suite set among rolling vineyards with wine tastings and farm-to-table breakfast.',
    price: 295,
    location: 'Napa, CA',
    image_url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600',
  },
  {
    id: '6',
    title: 'Lakeside Retreat',
    description: 'Peaceful retreat right on the lake with a private dock, kayaks, and fire pit.',
    price: 165,
    location: 'Lake Tahoe, CA',
    image_url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600',
  },
];

export default async function Home() {
  // Server-side data fetch — no useEffect needed
  const supabase = createServerClient();
  const { data: dbListings } = await supabase
    .from('listings')
    .select('*')
    .order('created_at', { ascending: false });

  const listings = dbListings && dbListings.length > 0 ? dbListings : sampleListings;

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Banner */}
      <div className="relative bg-gradient-to-br from-rose-50 via-white to-orange-50 border-b border-gray-100 py-14 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            Find your next
            <span className="text-rose-500"> perfect stay</span>
          </h1>
          <p className="text-gray-500 text-lg mb-8">
            Discover unique homes, cozy cottages, and stunning retreats around the world.
          </p>

          {/* Search bar (decorative for MVP) */}
          <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-full px-5 py-3 shadow-md max-w-lg mx-auto">
            <Search className="h-5 w-5 text-gray-400 shrink-0" />
            <input
              type="text"
              placeholder="Search destinations…"
              className="flex-1 text-sm text-gray-700 outline-none placeholder-gray-400 bg-transparent"
            />
            <button className="bg-rose-600 text-white text-sm font-medium px-4 py-1.5 rounded-full hover:bg-rose-700 transition-colors">
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Listings Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            {dbListings && dbListings.length > 0
              ? `${dbListings.length} place${dbListings.length !== 1 ? 's' : ''} to stay`
              : 'Featured stays'}
          </h2>
          {(!dbListings || dbListings.length === 0) && (
            <span className="text-xs text-gray-400 bg-gray-50 border border-gray-200 px-3 py-1 rounded-full">
              Sample listings — add yours via Host
            </span>
          )}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((listing) => (
            <ListingCard key={listing.id} {...listing} />
          ))}
        </div>
      </div>
    </div>
  );
}