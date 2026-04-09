import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MapPin, Star, ArrowLeft, Wifi, Car, Wind, Tv, Coffee, Waves } from 'lucide-react';
import { createServerClient } from '@/lib/supabase-server';
import BookingForm from '@/components/BookingForm';

// Server-side fallback sample data
const sampleListings = [
  {
    id: '1',
    title: 'Cozy Cottage in the Woods',
    description: 'A charming 1-bedroom cottage perfect for a peaceful retreat. Nestled among towering pines, this cozy getaway offers a wood-burning fireplace, full kitchen, and a wraparound porch with stunning forest views. Perfect for couples or solo travelers seeking solitude and serenity far from the city noise.',
    price: 120,
    location: 'Aspen, CO',
    image_url: 'https://images.unsplash.com/photo-1502672260264-1aa1defebb48?w=1200',
    user_id: null,
  },
  {
    id: '2',
    title: 'Modern Downtown Loft',
    description: 'Stylish open-concept loft in the heart of the city with stunning skyline views. This architecturally striking space features floor-to-ceiling windows, designer furniture, and a gourmet kitchen. Walk to top restaurants, galleries, and attractions. Gigabit WiFi included.',
    price: 180,
    location: 'San Francisco, CA',
    image_url: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200',
    user_id: null,
  },
  {
    id: '3',
    title: 'Beachfront Bungalow',
    description: 'Steps from the sand with breathtaking ocean views. Wake up to the sound of waves breaking and enjoy your morning coffee on the private deck. Comes fully equipped with beach chairs, umbrellas, snorkel gear, and a charcoal BBQ grill for evening cookouts.',
    price: 220,
    location: 'Miami, FL',
    image_url: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200',
    user_id: null,
  },
  {
    id: '4',
    title: 'Mountain View Cabin',
    description: 'Rustic yet modern cabin with panoramic mountain views, a private hot tub, and a stargazing deck. Hike directly from the property into miles of national forest trails.',
    price: 150,
    location: 'Breckenridge, CO',
    image_url: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=1200',
    user_id: null,
  },
  {
    id: '5',
    title: 'Vineyard Estate Suite',
    description: 'Luxurious suite set among rolling vineyards with private wine tastings, a plunge pool, and farm-to-table breakfast served daily on your terrace.',
    price: 295,
    location: 'Napa, CA',
    image_url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200',
    user_id: null,
  },
  {
    id: '6',
    title: 'Lakeside Retreat',
    description: 'Peaceful retreat right on the lake with a private dock, two kayaks, paddleboards, and a lakeside fire pit for evening s\'mores.',
    price: 165,
    location: 'Lake Tahoe, CA',
    image_url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200',
    user_id: null,
  },
];

const amenityIcons = [
  { label: 'WiFi', icon: Wifi },
  { label: 'Free parking', icon: Car },
  { label: 'Air conditioning', icon: Wind },
  { label: 'TV', icon: Tv },
  { label: 'Kitchen', icon: Coffee },
  { label: 'Pool access', icon: Waves },
];

export default async function ListingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Fetch from Supabase first
  const supabase = createServerClient();
  const { data: dbListing } = await supabase
    .from('listings')
    .select('*')
    .eq('id', id)
    .single();

  // Fall back to sample data
  const listing = dbListing ?? sampleListings.find((l) => l.id === id) ?? null;

  if (!listing) notFound();

  const imgSrc = listing.image_url;

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Back */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 font-medium mb-6 transition-colors group"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />
          Back to listings
        </Link>

        {/* Title row */}
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{listing.title}</h1>
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 text-rose-400 fill-rose-400" />
              <span className="font-semibold text-sm text-gray-800">4.92</span>
              <span className="text-sm text-gray-500">(48 reviews)</span>
            </div>
            <div className="flex items-center gap-1 text-gray-500 text-sm">
              <MapPin className="h-4 w-4 text-rose-400" />
              {listing.location}
            </div>
          </div>
        </div>

        {/* Hero image */}
        <div className="relative rounded-2xl overflow-hidden h-80 sm:h-96 mb-10 shadow-sm bg-gray-100">
          {imgSrc ? (
            <Image
              src={imgSrc}
              alt={listing.title}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 960px"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <MapPin className="h-16 w-16 text-gray-300" />
            </div>
          )}
        </div>

        {/* Content + Booking grid */}
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Left: description + amenities */}
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">About this place</h2>
              <p className="text-gray-600 leading-relaxed">{listing.description || 'No description provided.'}</p>
            </div>

            <hr className="border-gray-100" />

            {/* Amenities */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">What this place offers</h2>
              <div className="grid grid-cols-2 gap-3">
                {amenityIcons.map(({ label, icon: Icon }) => (
                  <div key={label} className="flex items-center gap-3 text-gray-700 text-sm">
                    <Icon className="h-5 w-5 text-gray-400 shrink-0" />
                    {label}
                  </div>
                ))}
              </div>
            </div>

            <hr className="border-gray-100" />

            {/* Reviews placeholder */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-3">
                <Star className="h-5 w-5 text-rose-400 fill-rose-400 inline mr-1 mb-0.5" />
                4.92 · 48 reviews
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { name: 'Sarah K.', comment: 'Absolutely beautiful place. Clean, cozy, and exactly as described. Would love to come back!', date: 'March 2026' },
                  { name: 'James L.', comment: 'Perfect location and amazing host. The views were incredible and the amenities were top notch.', date: 'February 2026' },
                ].map((review) => (
                  <div key={review.name} className="bg-gray-50 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center text-rose-600 font-bold text-sm">
                        {review.name[0]}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800 text-sm">{review.name}</p>
                        <p className="text-gray-400 text-xs">{review.date}</p>
                      </div>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed">{review.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Booking form */}
          <div>
            <BookingForm listingId={id} pricePerNight={listing.price} />
          </div>
        </div>
      </div>
    </div>
  );
}
