import React from 'react';
import { PropertyProps } from '../../interfaces/index';

const PropertyCard: React.FC<PropertyProps> = ({ 
  id,
  name, 
  address, 
  rating, 
  price, 
  image, 
  discount 
}) => {
  return (

    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
      
        <img
          src={image}
          alt={name}
          className="w-full h-48 object-cover"
        />
        {discount && (
          <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded text-sm font-medium">
            {discount}% OFF
          </div>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{name}</h3>
        
        <p className="text-gray-600 text-sm mb-3">
          {address.city}, {address.state}, {address.country}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <span className="text-yellow-400">★</span>
            <span className="text-sm font-medium text-gray-700">{rating}</span>
          </div>
          
          <div className="text-right">
            <span className="text-lg font-bold text-gray-900">${price}</span>
            <span className="text-gray-600 text-sm">/night</span>
          </div>
        </div>
      </div>


    </div>

  );
};

export default PropertyCard;