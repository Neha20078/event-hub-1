import React, { useState } from 'react';
import { Search, Filter, Calendar, SortAsc, SortDesc } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card } from './ui/card';
import { useApp } from '../App';
import { EventCard } from './event-card';

export function EventList() {
  const { events, setIsEventCreationOpen, user } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('date-asc');

  const categories = ['all', 'Technology', 'Workshop', 'Entertainment', 'Social', 'Sports', 'Education', 'Health', 'Business'];

  const filteredAndSortedEvents = events
    .filter(event => {
      const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           event.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'date-asc':
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        case 'date-desc':
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        case 'title-asc':
          return a.title.localeCompare(b.title);
        case 'title-desc':
          return b.title.localeCompare(a.title);
        case 'rsvp-high':
          return b.rsvpCount - a.rsvpCount;
        case 'rsvp-low':
          return a.rsvpCount - b.rsvpCount;
        default:
          return 0;
      }
    });

  const getSortIcon = () => {
    if (sortBy.includes('asc') || sortBy === 'rsvp-low') {
      return <SortAsc className="w-4 h-4" />;
    }
    return <SortDesc className="w-4 h-4" />;
  };

  const getSortLabel = () => {
    switch (sortBy) {
      case 'date-asc':
        return 'Date (Earliest)';
      case 'date-desc':
        return 'Date (Latest)';
      case 'title-asc':
        return 'Title (A-Z)';
      case 'title-desc':
        return 'Title (Z-A)';
      case 'rsvp-high':
        return 'Most Popular';
      case 'rsvp-low':
        return 'Least Popular';
      default:
        return 'Sort by';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl mb-2">All Events</h1>
          <p className="text-muted-foreground">
            Discover and join {events.length} amazing community events
          </p>
        </div>
        
        {user && (
          <Button
            onClick={() => setIsEventCreationOpen(true)}
            className="bg-purple-600 hover:bg-purple-700 text-white"
          >
            Create Event
          </Button>
        )}
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col lg:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search events, descriptions, or locations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full sm:w-48">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full sm:w-48">
              {getSortIcon()}
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="date-asc">Date (Earliest)</SelectItem>
              <SelectItem value="date-desc">Date (Latest)</SelectItem>
              <SelectItem value="title-asc">Title (A-Z)</SelectItem>
              <SelectItem value="title-desc">Title (Z-A)</SelectItem>
              <SelectItem value="rsvp-high">Most Popular</SelectItem>
              <SelectItem value="rsvp-low">Least Popular</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Results Summary */}
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-muted-foreground">
          {filteredAndSortedEvents.length === events.length
            ? `Showing all ${events.length} events`
            : `Showing ${filteredAndSortedEvents.length} of ${events.length} events`
          }
          {(searchQuery || selectedCategory !== 'all') && (
            <span>
              {searchQuery && ` matching "${searchQuery}"`}
              {selectedCategory !== 'all' && ` in ${selectedCategory}`}
            </span>
          )}
        </p>
        
        <p className="text-sm text-muted-foreground">
          Sorted by {getSortLabel().toLowerCase()}
        </p>
      </div>

      {/* Events Grid */}
      {filteredAndSortedEvents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAndSortedEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <Card className="p-12 text-center">
          <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-6" />
          <h3 className="text-xl mb-3">No events found</h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            {searchQuery || selectedCategory !== 'all' 
              ? 'Try adjusting your search terms or filters to find more events.'
              : 'There are no events available at the moment. Be the first to create one!'
            }
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            {(searchQuery || selectedCategory !== 'all') && (
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
              >
                Clear Filters
              </Button>
            )}
            
            {user && (
              <Button
                onClick={() => setIsEventCreationOpen(true)}
                className="bg-purple-600 hover:bg-purple-700 text-white"
              >
                Create First Event
              </Button>
            )}
          </div>
        </Card>
      )}
    </div>
  );
}