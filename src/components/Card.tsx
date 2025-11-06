import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface Doctor {
  name: string;
  tag?: string;
  initials?: string;
}

interface CardProps {
  room: string;
  doctors: Doctor[];
  cases: number;
  isActive?: boolean;
  onPress?: () => void;
}

export const Card: React.FC<CardProps> = ({
  room,
  doctors,
  cases,
  isActive = false,
  onPress,
}) => {
  // Get initials from name if not provided
  const getInitials = (name: string) => {
    if (!name) return '?';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <TouchableOpacity
      style={[styles.card, isActive && styles.cardActive]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      {/* Icon and Profile Images */}
      <View style={styles.topSection}>
        <View style={styles.iconContainer}>
          <Text style={styles.iconText}>💉</Text>
        </View>
        {doctors.length > 0 && (
          <View style={styles.profileStack}>
            {doctors.slice(0, 3).map((doctor, index) => {
              const isFinley = doctor.name === 'Finley';
              const isChrisA = doctor.name === 'Chris A';
              const isAlecG = doctor.name === 'Alec G';
              const isSarahM = doctor.name === 'Sarah M';
              
              // Determine border color
              let borderColorStyle = null;
              if (isFinley) {
                borderColorStyle = styles.profileCircleRed;
              } else if (isChrisA || isAlecG || isSarahM) {
                borderColorStyle = styles.profileCirclePurple;
              } else if (index === 0) {
                borderColorStyle = styles.profileCircleBlue;
              } else if (index === 1) {
                borderColorStyle = styles.profileCirclePurple;
              }
              
              return (
                <View
                  key={index}
                  style={[
                    styles.profileCircle,
                    borderColorStyle,
                    (index === 1 || index === 2) && styles.profileCircleOverlap,
                  ]}
                >
                  <Text style={styles.profileText}>
                    {doctor.initials || getInitials(doctor.name)}
                  </Text>
                </View>
              );
            })}
          </View>
        )}
      </View>

      {/* Room Title */}
      <Text style={styles.title}>{room}</Text>

      {/* Cases Count */}
      <Text style={styles.casesText}>{cases} cases</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    width: 140,
    height: 140,
    marginRight: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
    justifyContent: 'space-between',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  cardActive: {
    borderColor: '#4F46E5', // primary color
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  topSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  iconContainer: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    fontSize: 20,
  },
  profileStack: {
    flexDirection: 'row',
    marginLeft: 8,
  },
  profileCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  profileCircleBlue: {
    borderColor: '#2563EB', // badgeBlue from design system
  },
  profileCirclePurple: {
    borderColor: '#9333EA', // purple - completed color
  },
  profileCircleRed: {
    borderColor: '#EF4444', // error - red
  },
  profileCircleOverlap: {
    marginLeft: -8,
  },
  profileText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#475569',
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 8,
  },
  casesText: {
    fontSize: 12,
    fontWeight: '400',
    color: '#64748B',
  },
});

