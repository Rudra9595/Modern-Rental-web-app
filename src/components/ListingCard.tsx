import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Star } from 'lucide-react';

interface ListingCardProps {
  id: string;
  title: string;
  description?: string;
  price: number;
  location: string;
  image_url?: string;
  imageUrl?: string;
}

export default function ListingCard({
  id,
  title,
  description,
  price,
  location,
  image_url,
  imageUrl,
}: ListingCardProps) {
  const imgSrc = image_url || imageUrl;

  return (
    <Link href={`/listings/${id}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 group-hover:-translate-y-0.5">
        {/* Image */}
        <div className="relative w-full h-56 bg-gray-100 overflow-hidden">
          {imgSrc ? (
            <Image
              src={imgSrc}
              alt={title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-100">
              <MapPin className="text-gray-300 h-10 w-10" />
            </div>
          )}
          {/* Price badge */}
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm">
            ${price}/night
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3 className="font-semibold text-gray-900 text-sm leading-snug line-clamp-1 flex-1">
              {title}
            </h3>
            <div className="flex items-center gap-0.5 shrink-0">
              <Star className="h-3.5 w-3.5 text-rose-400 fill-rose-400" />
              <span className="text-xs font-medium text-gray-700">4.9</span>
            </div>
          </div>

          <div className="flex items-center gap-1 text-gray-400 text-xs mb-3">
            <MapPin className="h-3 w-3" />
            <span>{location}</span>
          </div>

          {description && (
            <p className="text-gray-500 text-xs line-clamp-2 mb-3">{description}</p>
          )}

          <div className="pt-3 border-t border-gray-50">
            <span className="text-sm font-bold text-gray-900">${price}</span>
            <span className="text-xs text-gray-400 ml-1">/ night</span>
          </div>
        </div>
      </div>
    </Link>
  );
}