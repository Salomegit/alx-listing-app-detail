import React from "react";
import Image from "next/image";
import { CardProps } from "../../interfaces";
import { CURRENT_SYMBOL, DEFAULT_PROPERTY_IMAGE } from "../../constants";


const Card: React.FC<CardProps> =({
  title = 'Property Title',
  description = 'Property description',
  image = DEFAULT_PROPERTY_IMAGE,
  price = 0,
  rating = 0,
  location = 'Location',
  className = '',
}) => {
    return(
         <div className={`bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 ${className}`}>
      {/* Property Image */}
      <div className="relative w-full h-48">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      
      {/* Property Details */}
      <div className="p-4">
        {/* Location and Rating */}
        <div className="flex justify-between items-start mb-2">
          <p className="text-sm text-gray-600 truncate">{location}</p>
          {rating > 0 && (
            <div className="flex items-center">
              <span className="text-yellow-500 text-sm">★</span>
              <span className="text-sm text-gray-700 ml-1">{rating.toFixed(1)}</span>
            </div>
          )}
        </div>
        
        {/* Title */}
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{title}</h3>
        
        {/* Description */}
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{description}</p>
        
        {/* Price */}
        <div className="flex items-center justify-between">
          <span className="font-bold text-lg text-gray-900">
            {CURRENT_SYMBOL}{price}
            <span className="text-sm font-normal text-gray-600"> / night</span>
          </span>
        </div>
      </div>
    </div>
     )
}

export default Card