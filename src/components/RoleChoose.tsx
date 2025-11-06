import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface RolePerson {
  name: string;
  role?: string;
  iconColor: string;
  iconType: 'stethoscope' | 'scissors';
}

interface RoleChooseProps {
  room: string;
  persons: RolePerson[];
}

export const RoleChoose: React.FC<RoleChooseProps> = ({ room, persons }) => {
  // Ensure Anthony T-B is always first
  const sortedPersons = [
    ...persons.filter((p) => p.name === 'Anthony T-B'),
    ...persons.filter((p) => p.name !== 'Anthony T-B'),
  ];

  // Get initials from name
  const getInitials = (name: string) => {
    if (!name) return '?';
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{room}</Text>
        <View style={styles.activeBadge}>
          <Text style={styles.activeText}>Active</Text>
        </View>
      </View>
      <View style={styles.personsContainer}>
        {sortedPersons.map((person, index) => (
          <View key={index} style={[styles.personCard, index < sortedPersons.length - 1 && styles.personCardMargin]}>
            <TouchableOpacity style={styles.dragHandle}>
              <Text style={styles.dragIcon}>⋮</Text>
            </TouchableOpacity>
            <View
              style={[
                styles.profileCircle,
                { borderColor: person.iconColor },
              ]}
            >
              <Text style={styles.profileText}>
                {getInitials(person.name)}
              </Text>
            </View>
            <View style={styles.nameContainer}>
              <Text style={styles.name}>{person.name}</Text>
              {person.role && (
                <Text style={styles.role}>{person.role}</Text>
              )}
            </View>
            <TouchableOpacity style={styles.closeButton}>
              <Text style={styles.closeIcon}>×</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#475569', // badgeGray - dark gray
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    flex: 1,
  },
  activeBadge: {
    backgroundColor: '#3B82F6', // info - blue
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  activeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  personsContainer: {
    // gap property not supported in all React Native versions
  },
  personCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#64748B', // muted gray
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#94A3B8',
  },
  personCardMargin: {
    marginBottom: 8,
  },
  dragHandle: {
    marginRight: 12,
  },
  dragIcon: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  profileCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    borderWidth: 2,
  },
  profileText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
  },
  nameContainer: {
    flex: 1,
  },
  name: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  role: {
    fontSize: 12,
    fontWeight: '400',
    color: '#E2E8F0',
    marginTop: 2,
  },
  closeButton: {
    padding: 4,
  },
  closeIcon: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: '700',
  },
});

