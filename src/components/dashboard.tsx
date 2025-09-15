import React, { useState } from 'react';
import { Search, Filter, Calendar, Users, TrendingUp, Plus } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { useApp } from '../App';
import { EventCard } from './event-card';

export function Dashboard() {
  const { user, events, setIsAuthModalOpen, setIsEventCreationOpen } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', 'Technology', 'Workshop', 'Entertainment', 'Social', 'Sports'];

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const upcomingEvents = filteredEvents.slice(0, 3);
  const totalRSVPs = events.reduce((sum, event) => sum + event.rsvpCount, 0);
  const nextEvent = events.length > 0 ? events.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0] : null;

  if (!user) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Calendar className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl mb-4">Welcome to EventHub</h1>
          <p className="text-muted-foreground mb-8">
            Discover, create, and attend amazing community events. Connect with your community and never miss out on exciting activities.
          </p>
          <Button
            onClick={() => setIsAuthModalOpen(true)}
            className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3"
          >
            Get Started
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Welcome back, {user.name}!</h1>
        <p className="text-muted-foreground">
          Stay up to date with {user.communityName} events and activities.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Next Event</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {nextEvent ? (
              <>
                <div className="text-2xl font-bold">{nextEvent.title}</div>
                <p className="text-xs text-muted-foreground">
                  {new Date(nextEvent.date).toLocaleDateString()} at {nextEvent.time}
                </p>
              </>
            ) : (
              <div className="text-2xl font-bold text-muted-foreground">No upcoming events</div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Events</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{events.length}</div>
            <p className="text-xs text-muted-foreground">
              {events.length === 0 ? '0 Active community events' : 'Active community events'}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total RSVPs</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalRSVPs}</div>
            <p className="text-xs text-muted-foreground">
              {totalRSVPs === 0 ? '0 Community participation' : 'Community participation'}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search events..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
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
      </div>

      {/* Upcoming Events */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl">Upcoming Events</h2>
          <Button
            onClick={() => setIsEventCreationOpen(true)}
            className="bg-purple-600 hover:bg-purple-700 text-white"
          >
            Create Event
          </Button>
        </div>

        {upcomingEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {upcomingEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center border-dashed border-2">
            <div className="max-w-md mx-auto">
              <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Calendar className="w-12 h-12 text-purple-600" />
              </div>
              <h3 className="text-xl mb-3">No events yet</h3>
              <p className="text-muted-foreground mb-8">
                {searchQuery || selectedCategory !== 'all' 
                  ? 'Try adjusting your search or filters to find more events.'
                  : 'Create your first event to get started and bring your community together.'
                }
              </p>
              <Button
                onClick={() => setIsEventCreationOpen(true)}
                size="lg"
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3"
              >
                <Plus className="w-5 h-5 mr-2" />
                Create Your First Event
              </Button>
            </div>
          </Card>
        )}
      </div>

      {/* Quick Calendar Widget */}
      {events.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>This Month's Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2 text-center">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div key={day} className="text-sm font-medium text-muted-foreground py-2">
                  {day}
                </div>
              ))}
              {Array.from({ length: 31 }, (_, i) => {
                const day = i + 1;
                const hasEvent = events.some(event => {
                  const eventDate = new Date(event.date);
                  return eventDate.getDate() === day;
                });
                
                return (
                  <div
                    key={day}
                    className={`py-2 text-sm rounded-md ${
                      hasEvent 
                        ? 'bg-purple-600 text-white' 
                        : 'hover:bg-muted'
                    }`}
                  >
                    {day}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}