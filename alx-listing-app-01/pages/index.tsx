import React from "react";
import Head from "next/head";
import Card from "../components/common/Card";
import Button from "../components/common/Button";
import { SAMPLE_PROPERTIES } from "../constants";
import {DEFAULT_PROPERTY_IMAGE} from "../constants/index"
import { useState } from "react";
import PropertyCard from "@/components/common/PropertyProps";
import { PROPERTYLISTINGSAMPLE, FILTER_OPTIONS } from "../interfaces";
import Pill from "@/components/common/Pill";


const Home: React.FC = () => {
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const handleFilterClick = (label: string) => {
    setActiveFilters(prev => 
      prev.includes(label) 
        ? prev.filter(filter => filter !== label)
        : [...prev, label]
    );
  };
  return (
    <>
      <Head>
        <title>ALX Listing App - Airbnb Clone</title>
        <meta
          name="description"
          content="Find and book amazing properties worldwide"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="sticky top-0 bg-white shadow z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <h1 className="text-2xl font-extrabold text-red-500 tracking-tight">
                ALX Listing App
              </h1>
              <nav className="hidden md:flex space-x-8 font-medium">
                <a href="#" className="text-gray-700 hover:text-red-500 transition">
                  Home
                </a>
                <a href="#" className="text-gray-700 hover:text-red-500 transition">
                  Stays
                </a>
                <a href="#" className="text-gray-700 hover:text-red-500 transition">
                  Experiences
                </a>
              </nav>
              <Button variant="primary" className="rounded-full px-5 py-2">
                Sign In
              </Button>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <section className="bg-gradient-to-r from-red-100 via-white to-red-50 py-20"    
          style={{ backgroundImage: `url(${DEFAULT_PROPERTY_IMAGE})` }}
>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
              Find your next stay ✨
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 mb-10">
              Search low prices on hotels, homes, and much more...
            </p>
            <Button variant="primary" size="lg" className="rounded-full px-8 py-3">
              Start Searching
            </Button>
          </div>
        </section>

        {/* Properties Grid */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-3xl font-bold text-gray-900 mb-10">
              Featured Properties
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {SAMPLE_PROPERTIES.map((property,) => (
                <Card
                  key={property.id}
                  title={property.title}
                  price={property.price}
                  location={property.location}
                  rating={property.rating}
                  description="A perfect place to stay for your next adventure."
                  className="rounded-2xl shadow hover:shadow-lg hover:scale-105 transition transform duration-200"
                  // image={property.image}
                />
              ))}
            </div>
          </div>
        </section>

         <section className="py-8 bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Filter by:</h3>
            <div className="flex flex-wrap gap-3">
              {FILTER_OPTIONS.map((filter) => (
                <Pill
                  key={filter}
                  label={filter}
                  isActive={activeFilters.includes(filter)}
                  onClick={handleFilterClick}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Property Listings Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-3xl font-bold text-gray-900">
                Featured Properties
              </h3>
              <p className="text-gray-600">
                {PROPERTYLISTINGSAMPLE.length} properties found
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {PROPERTYLISTINGSAMPLE.map((property,index) => (
                <PropertyCard
                  key={index}
                  name={property.name}
                  address={property.address}
                  rating={property.rating}
                  category={property.category}
                  price={property.price}
                  offers={property.offers}
                  image={property.image}
                  discount={property.discount}
                />
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Home;
