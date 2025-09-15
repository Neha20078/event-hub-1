import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Users, Share2, Plus, Minus, ExternalLink } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { useApp } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function EventDetailModal() {
  const { isEventDetailOpen, setIsEventDetailOpen, selectedEvent, user, events, setEvents } = useApp();
  const [isRSVPLoading, setIsRSVPLoading] = useState(false);

  if (!selectedEvent) return null;

  const isUserAttending = user && selectedEvent.attendees.includes(user.id);
  const canRSVP = user && !isUserAttending && selectedEvent.rsvpCount < selectedEvent.rsvpLimit;
  const canCancelRSVP = user && isUserAttending;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      year: 'numeric',
      month: 'long', 
      day: 'numeric'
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

  const handleRSVP = async () => {
    if (!user) return;
    
    setIsRSVPLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const updatedEvents = events.map(event => {
        if (event.id === selectedEvent.id) {
          const updatedAttendees = [...event.attendees, user.id];
          return {
            ...event,
            attendees: updatedAttendees,
            rsvpCount: event.rsvpCount + 1
          };
        }
        return event;
      });
      
      setEvents(updatedEvents);
      setIsRSVPLoading(false);
    }, 500);
  };

  const handleCancelRSVP = async () => {
    if (!user) return;
    
    setIsRSVPLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const updatedEvents = events.map(event => {
        if (event.id === selectedEvent.id) {
          const updatedAttendees = event.attendees.filter(id => id !== user.id);
          return {
            ...event,
            attendees: updatedAttendees,
            rsvpCount: Math.max(0, event.rsvpCount - 1)
          };
        }
        return event;
      });
      
      setEvents(updatedEvents);
      setIsRSVPLoading(false);
    }, 500);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: selectedEvent.title,
          text: selectedEvent.description,
          url: window.location.href
        });
      } catch (error) {
        // Fallback to clipboard
        navigator.clipboard.writeText(window.location.href);
      }
    } else {
      // Fallback to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const addToCalendar = () => {
    const startDate = new Date(`${selectedEvent.date}T${selectedEvent.time}`);
    const endDate = new Date(startDate.getTime() + 2 * 60 * 60 * 1000); // Assume 2 hour duration
    
    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(selectedEvent.title)}&dates=${startDate.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')}/${endDate.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')}&details=${encodeURIComponent(selectedEvent.description)}&location=${encodeURIComponent(selectedEvent.location)}`;
    
    window.open(googleCalendarUrl, '_blank');
  };

  const rsvpPercentage = (selectedEvent.rsvpCount / selectedEvent.rsvpLimit) * 100;

  return (
    <Dialog open={isEventDetailOpen} onOpenChange={setIsEventDetailOpen}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="space-y-4">
            {/* Event Image */}
            {selectedEvent.imageUrl && (
              <div className="w-full h-48 rounded-lg overflow-hidden">
                <ImageWithFallback
                  src={selectedEvent.imageUrl}
                  alt={selectedEvent.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            
            {/* Event Header */}
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <Badge className={getCategoryColor(selectedEvent.category)}>
                  {selectedEvent.category}
                </Badge>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleShare}
                    className="flex items-center space-x-1"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>Share</span>
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={addToCalendar}
                    className="flex items-center space-x-1"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Add to Calendar</span>
                  </Button>
                </div>
              </div>
              
              <DialogTitle className="text-2xl">{selectedEvent.title}</DialogTitle>
              <DialogDescription>
                Event details and RSVP information
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Event Details */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <Calendar className="w-5 h-5 text-blue-500" />
              <div>
                <p className="font-medium">{formatDate(selectedEvent.date)}</p>
                <p className="text-sm text-muted-foreground">Date</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Clock className="w-5 h-5 text-green-500" />
              <div>
                <p className="font-medium">{formatTime(selectedEvent.time)}</p>
                <p className="text-sm text-muted-foreground">Time</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <MapPin className="w-5 h-5 text-red-500" />
              <div>
                <p className="font-medium">{selectedEvent.location}</p>
                <p className="text-sm text-muted-foreground">Location</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Users className="w-5 h-5 text-purple-500" />
              <div>
                <p className="font-medium">{selectedEvent.rsvpCount} / {selectedEvent.rsvpLimit} attendees</p>
                <p className="text-sm text-muted-foreground">RSVP Status</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* RSVP Progress */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-medium">RSVP Progress</h3>
              <span className="text-sm text-muted-foreground">{Math.round(rsvpPercentage)}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-3">
              <div 
                className="bg-purple-600 h-3 rounded-full transition-all duration-500"
                style={{ width: `${Math.min(rsvpPercentage, 100)}%` }}
              />
            </div>
          </div>

          <Separator />

          {/* Event Description */}
          <div className="space-y-3">
            <h3 className="font-medium">About This Event</h3>
            <p className="text-muted-foreground leading-relaxed">
              {selectedEvent.description}
            </p>
          </div>

          {/* RSVP Actions */}
          {user && (
            <>
              <Separator />
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="font-medium">
                    {isUserAttending ? 'You\'re attending this event' : 'Join this event'}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {isUserAttending 
                      ? 'You will receive reminders about this event'
                      : canRSVP 
                        ? 'RSVP to secure your spot'
                        : 'This event is currently full'
                    }
                  </p>
                </div>
                
                <div className="flex space-x-2">
                  {isUserAttending ? (
                    <Button
                      variant="outline"
                      onClick={handleCancelRSVP}
                      disabled={isRSVPLoading}
                      className="flex items-center space-x-2"
                    >
                      <Minus className="w-4 h-4" />
                      <span>{isRSVPLoading ? 'Canceling...' : 'Cancel RSVP'}</span>
                    </Button>
                  ) : (
                    <Button
                      onClick={handleRSVP}
                      disabled={!canRSVP || isRSVPLoading}
                      className="bg-purple-600 hover:bg-purple-700 text-white flex items-center space-x-2"
                    >
                      <Plus className="w-4 h-4" />
                      <span>
                        {isRSVPLoading 
                          ? 'RSVPing...' 
                          : !canRSVP && selectedEvent.rsvpCount >= selectedEvent.rsvpLimit
                            ? 'Event Full'
                            : 'RSVP'
                        }
                      </span>
                    </Button>
                  )}
                </div>
              </div>
            </>
          )}

          {!user && (
            <>
              <Separator />
              <div className="text-center py-4">
                <p className="text-muted-foreground mb-3">
                  Sign in to RSVP and receive event reminders
                </p>
                <Button
                  onClick={() => setIsEventDetailOpen(false)}
                  className="bg-purple-600 hover:bg-purple-700 text-white"
                >
                  Sign In to RSVP
                </Button>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}