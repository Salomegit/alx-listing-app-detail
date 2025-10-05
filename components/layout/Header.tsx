import React from 'react';

const Header = () => {
  const accommodationTypes = ['Rooms', 'Mansion', 'Countryside', 'Villa', 'Apartment'];

  return (
    <header className="bg-white shadow-md py-4">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="text-2xl font-bold text-blue-600">
            StayFinder
          </div>

          {/* Search Bar */}
          <div className="flex-1 mx-8">
            <input
              type="text"
              placeholder="Search destinations..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Auth Buttons */}
          <div className="flex space-x-4">
            <button className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50">
              Sign In
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Sign Up
            </button>
          </div>
        </div>

        {/* Accommodation Types */}
        <nav className="mt-4">
          <ul className="flex space-x-6 text-sm">
            {accommodationTypes.map((type) => (
              <li key={type}>
                <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
                  {type}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;