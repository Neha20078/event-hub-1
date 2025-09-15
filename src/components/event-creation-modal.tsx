import React, { useState } from 'react';
import { X, Calendar, Clock, MapPin, Users, Type, FileText, Tag } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { useApp, Event } from '../App';

export function EventCreationModal() {
  const { isEventCreationOpen, setIsEventCreationOpen, events, setEvents, user } = useApp();
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [form, setForm] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    category: '',
    rsvpLimit: 50,
    imageUrl: ''
  });

  const categories = ['Technology', 'Workshop', 'Entertainment', 'Social', 'Sports', 'Education', 'Health', 'Business'];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!form.title.trim()) {
      newErrors.title = 'Event title is required';
    }

    if (!form.description.trim()) {
      newErrors.description = 'Event description is required';
    }

    if (!form.date) {
      newErrors.date = 'Event date is required';
    } else {
      const eventDate = new Date(form.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (eventDate < today) {
        newErrors.date = 'Event date cannot be in the past';
      }
    }

    if (!form.time) {
      newErrors.time = 'Event time is required';
    }

    if (!form.location.trim()) {
      newErrors.location = 'Event location is required';
    }

    if (!form.category) {
      newErrors.category = 'Event category is required';
    }

    if (form.rsvpLimit < 1) {
      newErrors.rsvpLimit = 'RSVP limit must be at least 1';
    } else if (form.rsvpLimit > 1000) {
      newErrors.rsvpLimit = 'RSVP limit cannot exceed 1000';
    }

    return newErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      return;
    }

    setIsLoading(true);
    setErrors({});

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsLoading(false);
      return;
    }

    // Simulate API call
    setTimeout(() => {
      const newEvent: Event = {
        id: Math.random().toString(36).substr(2, 9),
        title: form.title,
        description: form.description,
        date: form.date,
        time: form.time,
        location: form.location,
        category: form.category,
        rsvpLimit: form.rsvpLimit,
        rsvpCount: 0,
        imageUrl: form.imageUrl,
        createdBy: user.id,
        attendees: []
      };

      setEvents([...events, newEvent]);
      setIsEventCreationOpen(false);
      setForm({
        title: '',
        description: '',
        date: '',
        time: '',
        location: '',
        category: '',
        rsvpLimit: 50,
        imageUrl: ''
      });
      setIsLoading(false);
    }, 1000);
  };

  const handleClose = () => {
    setIsEventCreationOpen(false);
    setErrors({});
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <Dialog open={isEventCreationOpen} onOpenChange={setIsEventCreationOpen}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Calendar className="w-5 h-5" />
            <span>Create New Event</span>
          </DialogTitle>
          <DialogDescription>
            Fill out the form below to create a new community event
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Event Title */}
          <div className="space-y-2">
            <Label htmlFor="event-title">Event Title *</Label>
            <div className="relative">
              <Type className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                id="event-title"
                type="text"
                placeholder="Enter event title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="pl-10"
                disabled={isLoading}
              />
            </div>
            {errors.title && <p className="text-sm text-destructive">{errors.title}</p>}
          </div>

          {/* Event Description */}
          <div className="space-y-2">
            <Label htmlFor="event-description">Event Description *</Label>
            <div className="relative">
              <FileText className="absolute left-3 top-3 text-muted-foreground w-4 h-4" />
              <Textarea
                id="event-description"
                placeholder="Describe your event..."
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="pl-10 min-h-[100px]"
                disabled={isLoading}
              />
            </div>
            {errors.description && <p className="text-sm text-destructive">{errors.description}</p>}
          </div>

          {/* Date and Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="event-date">Date *</Label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  id="event-date"
                  type="date"
                  value={form.date}
                  min={today}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="pl-10 text-black [&::-webkit-datetime-edit]:text-black [&::-webkit-datetime-edit-text]:text-black [&::-webkit-datetime-edit-month-field]:text-black [&::-webkit-datetime-edit-day-field]:text-black [&::-webkit-datetime-edit-year-field]:text-black"
                  style={{ color: '#000000' }}
                  disabled={isLoading}
                />
              </div>
              {errors.date && <p className="text-sm text-destructive">{errors.date}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="event-time">Time *</Label>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  id="event-time"
                  type="time"
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  className="pl-10 text-black [&::-webkit-datetime-edit]:text-black [&::-webkit-datetime-edit-text]:text-black [&::-webkit-datetime-edit-hour-field]:text-black [&::-webkit-datetime-edit-minute-field]:text-black [&::-webkit-datetime-edit-ampm-field]:text-black"
                  style={{ color: '#000000' }}
                  disabled={isLoading}
                />
              </div>
              {errors.time && <p className="text-sm text-destructive">{errors.time}</p>}
            </div>
          </div>

          {/* Location */}
          <div className="space-y-2">
            <Label htmlFor="event-location">Location *</Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                id="event-location"
                type="text"
                placeholder="Enter event location"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="pl-10"
                disabled={isLoading}
              />
            </div>
            {errors.location && <p className="text-sm text-destructive">{errors.location}</p>}
          </div>

          {/* Category and RSVP Limit */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="event-category">Category *</Label>
              <Select value={form.category} onValueChange={(value) => setForm({ ...form, category: value })}>
                <SelectTrigger>
                  <div className="flex items-center space-x-2">
                    <Tag className="w-4 h-4 text-muted-foreground" />
                    <SelectValue placeholder="Select category" />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.category && <p className="text-sm text-destructive">{errors.category}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="rsvp-limit">RSVP Limit *</Label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  id="rsvp-limit"
                  type="number"
                  min="1"
                  max="1000"
                  value={form.rsvpLimit}
                  onChange={(e) => setForm({ ...form, rsvpLimit: parseInt(e.target.value) || 1 })}
                  className="pl-10"
                  disabled={isLoading}
                />
              </div>
              {errors.rsvpLimit && <p className="text-sm text-destructive">{errors.rsvpLimit}</p>}
            </div>
          </div>

          {/* Event Image URL (Optional) */}
          <div className="space-y-2">
            <Label htmlFor="event-image">Event Image URL (Optional)</Label>
            <Input
              id="event-image"
              type="url"
              placeholder="https://example.com/image.jpg"
              value={form.imageUrl}
              onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
              disabled={isLoading}
            />
            <p className="text-xs text-muted-foreground">
              Add an image URL to make your event more appealing
            </p>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end space-x-3 pt-4 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700 text-white"
              disabled={isLoading}
            >
              {isLoading ? 'Creating Event...' : 'Create Event'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}