import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

interface CalendarEvent {
  id: string;
  title: string;
  startTime: string; // Format: "8:15 AM"
  endTime?: string; // Format: "6:30 PM"
  surgeon: string;
  color: string;
}

interface SchedulingProps {
  events: CalendarEvent[];
}

export const Scheduling: React.FC<SchedulingProps> = ({ events }) => {
  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const ampm = hours >= 12 ? 'PM' : 'AM';
      const displayHours = hours % 12 || 12;
      const displayMinutes = minutes.toString().padStart(2, '0');
      setCurrentTime(`${displayHours}:${displayMinutes} ${ampm}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  // Get initials from name
  const getInitials = (name: string) => {
    if (!name) return '?';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  // Time slots from 7 AM to 7 PM
  const timeSlots = [];
  for (let hour = 7; hour <= 19; hour++) {
    const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
    const ampm = hour >= 12 ? 'PM' : 'AM';
    timeSlots.push({
      hour,
      display: `${displayHour} ${ampm}`,
      exact: `${displayHour}:00 ${ampm}`,
    });
  }

  // Convert time to minutes for positioning
  const timeToMinutes = (timeStr: string): number => {
    const [time, period] = timeStr.split(' ');
    const [hours, minutes = '0'] = time.split(':');
    let hour24 = parseInt(hours);
    if (period === 'PM' && hour24 !== 12) hour24 += 12;
    if (period === 'AM' && hour24 === 12) hour24 = 0;
    return hour24 * 60 + parseInt(minutes);
  };

  // Get current time position
  const getCurrentTimePosition = (): number => {
    const now = new Date();
    return now.getHours() * 60 + now.getMinutes();
  };

  const currentTimePosition = getCurrentTimePosition();
  const hourHeight = 60; // 60px per hour
  const startHour = 7; // 7 AM

  // Get event position and height
  const getEventPosition = (event: CalendarEvent) => {
    const startMinutes = timeToMinutes(event.startTime);
    const endMinutes = event.endTime
      ? timeToMinutes(event.endTime)
      : startMinutes + 60; // Default 1 hour if no end time
    
    // Calculate position relative to 7 AM
    const minutesFromStart = startMinutes - (startHour * 60);
    const durationMinutes = endMinutes - startMinutes;
    
    // Position: top is based on start time, height is based on duration
    const top = (minutesFromStart / 60) * hourHeight + 16; // Add padding
    const height = Math.max((durationMinutes / 60) * hourHeight, 100); // Minimum 100px to fit content
    
    return { top, height };
  };

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Time labels and grid */}
        <View style={styles.timelineContainer}>
          <View style={styles.timeColumn}>
            {timeSlots.map((slot, index) => (
              <View key={index} style={styles.timeSlot}>
                <Text style={styles.timeLabel}>{slot.display}</Text>
                {index < timeSlots.length - 1 && (
                  <Text style={styles.timeLabelExact}>{slot.exact}</Text>
                )}
                {index < timeSlots.length - 1 && (
                  <View style={styles.gridLine} />
                )}
              </View>
            ))}
          </View>

          {/* Current time indicator */}
          {currentTimePosition >= startHour * 60 && currentTimePosition <= 19 * 60 && (
            <View
              style={[
                styles.currentTimeLine,
                {
                  top: ((currentTimePosition - startHour * 60) / 60) * hourHeight + 16,
                },
              ]}
            >
              <View style={styles.currentTimeLabel}>
                <View style={styles.currentTimeDot} />
                <Text style={styles.currentTimeText}>{currentTime}</Text>
              </View>
            </View>
          )}

          {/* Events */}
          <View style={styles.eventsContainer}>
            {events
              .sort((a, b) => {
                // Sort events by start time to ensure proper ordering
                const aStart = timeToMinutes(a.startTime);
                const bStart = timeToMinutes(b.startTime);
                return aStart - bStart;
              })
              .map((event) => {
                const { top, height } = getEventPosition(event);
                return (
                  <TouchableOpacity
                    key={event.id}
                    style={[
                      styles.eventCard,
                      {
                        top,
                        height,
                        borderLeftColor: event.color,
                      },
                    ]}
                  >
                  <View style={styles.eventDragHandle}>
                    <Text style={styles.dragIcon}>⋮⋮</Text>
                  </View>
                  <TouchableOpacity style={styles.eventCloseButton}>
                    <Text style={styles.closeIcon}>×</Text>
                  </TouchableOpacity>
                  <Text style={styles.eventTitle}>{event.title}</Text>
                  <View style={styles.eventDetails}>
                    <Text style={styles.eventTimeIcon}>🕐</Text>
                    <Text style={styles.eventTime}>{event.startTime}</Text>
                    {event.endTime && (
                      <Text style={styles.eventTime}> - {event.endTime}</Text>
                    )}
                  </View>
                  <View style={[styles.eventDetails, styles.eventDetailsLast]}>
                    <View style={styles.surgeonProfileCircle}>
                      <Text style={styles.surgeonInitials}>
                        {getInitials(event.surgeon)}
                      </Text>
                    </View>
                    <Text style={styles.eventSurgeon}>{event.surgeon}</Text>
                  </View>
                  </TouchableOpacity>
                );
              })}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC', // background color
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  timelineContainer: {
    flexDirection: 'row',
    position: 'relative',
    minHeight: 13 * 60, // 13 hours * 60px per hour
    paddingTop: 16,
  },
  timeColumn: {
    width: 80,
    paddingLeft: 16,
  },
  timeSlot: {
    height: 60,
    position: 'relative',
  },
  timeLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
    marginBottom: 4,
  },
  timeLabelExact: {
    fontSize: 12,
    fontWeight: '400',
    color: '#94A3B8',
    marginBottom: 8,
  },
  gridLine: {
    position: 'absolute',
    left: 0,
    right: -1000,
    bottom: 0,
    height: 1,
    backgroundColor: '#E2E8F0',
  },
  currentTimeLine: {
    position: 'absolute',
    left: 80,
    right: 16,
    height: 2,
    backgroundColor: '#EF4444', // error - red
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#EF4444',
    zIndex: 10,
    marginTop: 16,
  },
  currentTimeLabel: {
    position: 'absolute',
    left: -70,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EF4444',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  currentTimeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#FFFFFF',
    marginRight: 6,
  },
  currentTimeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  eventsContainer: {
    flex: 1,
    marginLeft: 16,
    marginRight: 16,
    position: 'relative',
    paddingTop: 16,
    minHeight: 13 * 60, // Match timeline height
  },
  eventCard: {
    position: 'absolute',
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingTop: 12,
    paddingLeft: 12,
    paddingRight: 12,
    paddingBottom: 32,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  eventDragHandle: {
    position: 'absolute',
    top: 8,
    left: 8,
  },
  dragIcon: {
    fontSize: 12,
    color: '#94A3B8',
    letterSpacing: -2,
  },
  eventCloseButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    padding: 4,
  },
  closeIcon: {
    fontSize: 18,
    color: '#64748B',
    fontWeight: '700',
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 8,
    marginBottom: 8,
  },
  eventDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  eventDetailsLast: {
    marginBottom: 0,
  },
  eventTimeIcon: {
    fontSize: 14,
    marginRight: 6,
  },
  eventTime: {
    fontSize: 12,
    fontWeight: '400',
    color: '#64748B',
  },
  surgeonProfileCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
    borderWidth: 2,
    borderColor: '#EF4444', // error - red
  },
  surgeonInitials: {
    fontSize: 8,
    fontWeight: '600',
    color: '#475569',
  },
  eventSurgeon: {
    fontSize: 12,
    fontWeight: '400',
    color: '#64748B',
  },
});
