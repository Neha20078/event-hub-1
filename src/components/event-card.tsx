import React from 'react';
import { Calendar, MapPin, Users, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { useApp, Event } from '../App';

interface EventCardProps {
  event: Event;
}

export function EventCard({ event }: EventCardProps) {
  const { setSelectedEvent, setIsEventDetailOpen, user } = useApp();

  const handleViewDetails = () => {
    setSelectedEvent(event);
    setIsEventDetailOpen(true);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTime = (timeString: string) => {
    const [hours, minutes] = timeString.split(':');
    const date = new Date();
    date.setHours(parseInt(hours), parseInt(minutes));
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      'Technology': 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      'Workshop': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      'Entertainment': 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      'Social': 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
      'Sports': 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
  };

  const isUserAttending = user && event.attendees.includes(user.id);
  const rsvpPercentage = (event.rsvpCount / event.rsvpLimit) * 100;

  return (
    <Card className="group hover:shadow-lg transition-all duration-200 cursor-pointer border-border/50 hover:border-border">
      <CardHeader className="space-y-3">
        <div className="flex items-start justify-between">
          <Badge className={getCategoryColor(event.category)}>
            {event.category}
          </Badge>
          <div className="flex items-center space-x-1 text-sm text-muted-foreground">
            <Users className="w-4 h-4" />
            <span>{event.rsvpCount}/{event.rsvpLimit}</span>
          </div>
        </div>
        
        <div>
          <h3 className="line-clamp-2 group-hover:text-primary transition-colors">
            {event.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
            {event.description}
          </p>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-sm">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <span>{formatDate(event.date)}</span>
          </div>
          
          <div className="flex items-center space-x-2 text-sm">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <span>{formatTime(event.time)}</span>
          </div>
          
          <div className="flex items-center space-x-2 text-sm">
            <MapPin className="w-4 h-4 text-muted-foreground" />
            <span className="line-clamp-1">{event.location}</span>
          </div>
        </div>

        {/* RSVP Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>RSVP Progress</span>
            <span>{Math.round(rsvpPercentage)}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="bg-purple-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${Math.min(rsvpPercentage, 100)}%` }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleViewDetails}
            className="flex-1 mr-2"
          >
            View Details
          </Button>
          
          {user && (
            <Button
              size="sm"
              className={`px-4 ${
                isUserAttending 
                  ? 'bg-green-500 hover:bg-green-600 text-white' 
                  : 'bg-purple-600 hover:bg-purple-700 text-white'
              }`}
              disabled={!isUserAttending && event.rsvpCount >= event.rsvpLimit}
            >
              {isUserAttending ? 'Going' : event.rsvpCount >= event.rsvpLimit ? 'Full' : 'RSVP'}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}