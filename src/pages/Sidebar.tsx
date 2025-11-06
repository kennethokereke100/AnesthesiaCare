import React, { useState } from 'react';
import { StyleSheet, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from '../components/Header';
import { Card } from '../components/Card';
import { RoleChoose } from '../components/RoleChoose';
import { Scheduling } from '../components/Scheduling';

interface ORData {
  room: string;
  doctors: Array<{ name: string; initials: string }>;
  cases: number;
  team: Array<{
    name: string;
    role?: string;
    iconColor: string;
    iconType: 'stethoscope' | 'scissors';
  }>;
  events: Array<{
    id: string;
    title: string;
    startTime: string;
    endTime?: string;
    surgeon: string;
    color: string;
  }>;
}

export const Sidebar: React.FC = () => {
  const [activeOR, setActiveOR] = useState<string>('OR 1');

  // OR data with team members and events matching case counts
  const orData: ORData[] = [
    {
      room: 'OR 1',
      doctors: [
        { name: 'Anthony T-B', initials: 'AT' },
        { name: 'Alec G', initials: 'AG' },
        { name: 'Finley', initials: 'FI' },
      ],
      cases: 5,
      team: [
        {
          name: 'Anthony T-B',
          iconColor: '#3B82F6',
          iconType: 'stethoscope',
        },
        {
          name: 'Alec G',
          iconColor: '#9333EA',
          iconType: 'stethoscope',
        },
        {
          name: 'Finley',
          role: 'Surgeon',
          iconColor: '#EF4444',
          iconType: 'scissors',
        },
      ],
      events: [
        {
          id: '1',
          title: 'Hemithyroidectomy',
          startTime: '8:15 AM',
          surgeon: 'Finley',
          color: '#22C55E',
        },
        {
          id: '2',
          title: 'Parathyroidectomy',
          startTime: '11:15 AM',
          surgeon: 'Finley',
          color: '#3B82F6',
        },
        {
          id: '3',
          title: 'Dental Rehabilitation',
          startTime: '2:00 PM',
          surgeon: 'Finley',
          color: '#FACC15',
        },
        {
          id: '4',
          title: 'Laparoscopic Cholecystectomy',
          startTime: '4:00 PM',
          endTime: '6:30 PM',
          surgeon: 'Finley',
          color: '#EF4444',
        },
        {
          id: '5',
          title: 'Appendectomy',
          startTime: '7:00 PM',
          surgeon: 'Finley',
          color: '#9333EA',
        },
      ],
    },
    {
      room: 'OR 2',
      doctors: [
        { name: 'Anthony T-B', initials: 'AT' },
        { name: 'Chris A', initials: 'CA' },
        { name: 'Finley', initials: 'FI' },
      ],
      cases: 4,
      team: [
        {
          name: 'Anthony T-B',
          iconColor: '#3B82F6',
          iconType: 'stethoscope',
        },
        {
          name: 'Chris A',
          iconColor: '#9333EA',
          iconType: 'stethoscope',
        },
        {
          name: 'Finley',
          role: 'Surgeon',
          iconColor: '#EF4444',
          iconType: 'scissors',
        },
      ],
      events: [
        {
          id: '1',
          title: 'Knee Arthroscopy',
          startTime: '9:00 AM',
          surgeon: 'Finley',
          color: '#22C55E',
        },
        {
          id: '2',
          title: 'Hip Replacement',
          startTime: '11:30 AM',
          endTime: '1:30 PM',
          surgeon: 'Finley',
          color: '#3B82F6',
        },
        {
          id: '3',
          title: 'Shoulder Surgery',
          startTime: '3:00 PM',
          surgeon: 'Finley',
          color: '#FACC15',
        },
        {
          id: '4',
          title: 'ACL Reconstruction',
          startTime: '5:00 PM',
          endTime: '7:00 PM',
          surgeon: 'Finley',
          color: '#EF4444',
        },
      ],
    },
    {
      room: 'OR 3',
      doctors: [
        { name: 'Anthony T-B', initials: 'AT' },
        { name: 'Sarah M', initials: 'SM' },
        { name: 'Finley', initials: 'FI' },
      ],
      cases: 6,
      team: [
        {
          name: 'Anthony T-B',
          iconColor: '#3B82F6',
          iconType: 'stethoscope',
        },
        {
          name: 'Sarah M',
          iconColor: '#9333EA',
          iconType: 'stethoscope',
        },
        {
          name: 'Finley',
          role: 'Surgeon',
          iconColor: '#EF4444',
          iconType: 'scissors',
        },
      ],
      events: [
        {
          id: '1',
          title: 'Cardiac Catheterization',
          startTime: '7:30 AM',
          surgeon: 'Finley',
          color: '#22C55E',
        },
        {
          id: '2',
          title: 'Angioplasty',
          startTime: '10:00 AM',
          surgeon: 'Finley',
          color: '#3B82F6',
        },
        {
          id: '3',
          title: 'Pacemaker Implant',
          startTime: '12:00 PM',
          endTime: '2:00 PM',
          surgeon: 'Finley',
          color: '#FACC15',
        },
        {
          id: '4',
          title: 'Coronary Bypass',
          startTime: '3:00 PM',
          endTime: '6:00 PM',
          surgeon: 'Finley',
          color: '#EF4444',
        },
        {
          id: '5',
          title: 'Valve Replacement',
          startTime: '6:30 PM',
          surgeon: 'Finley',
          color: '#9333EA',
        },
        {
          id: '6',
          title: 'Cardiac Ablation',
          startTime: '8:00 PM',
          surgeon: 'Finley',
          color: '#2563EB',
        },
      ],
    },
    {
      room: 'OR 4',
      doctors: [
        { name: 'Anthony T-B', initials: 'AT' },
        { name: 'Michael R', initials: 'MR' },
        { name: 'Finley', initials: 'FI' },
      ],
      cases: 3,
      team: [
        {
          name: 'Anthony T-B',
          iconColor: '#3B82F6',
          iconType: 'stethoscope',
        },
        {
          name: 'Michael R',
          iconColor: '#9333EA',
          iconType: 'stethoscope',
        },
        {
          name: 'Finley',
          role: 'Surgeon',
          iconColor: '#EF4444',
          iconType: 'scissors',
        },
      ],
      events: [
        {
          id: '1',
          title: 'Cataract Surgery',
          startTime: '8:00 AM',
          surgeon: 'Finley',
          color: '#22C55E',
        },
        {
          id: '2',
          title: 'LASIK Procedure',
          startTime: '10:30 AM',
          surgeon: 'Finley',
          color: '#3B82F6',
        },
        {
          id: '3',
          title: 'Retinal Detachment Repair',
          startTime: '2:00 PM',
          endTime: '4:30 PM',
          surgeon: 'Finley',
          color: '#EF4444',
        },
      ],
    },
  ];

  const activeORData = orData.find((or) => or.room === activeOR) || orData[0];

  return (
    <SafeAreaView style={styles.container} edges={['left', 'right', 'bottom']}>
      <Header />
      <View style={styles.content}>
        <View style={styles.cardsContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalScroll}
          >
            {orData.map((or) => (
              <Card
                key={or.room}
                room={or.room}
                doctors={or.doctors}
                cases={or.cases}
                isActive={or.room === activeOR}
                onPress={() => setActiveOR(or.room)}
              />
            ))}
          </ScrollView>
        </View>
        <View style={styles.schedulingSection}>
          <RoleChoose room={activeORData.room} persons={activeORData.team} />
          <Scheduling events={activeORData.events} />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
    paddingTop: 16,
  },
  cardsContainer: {
    height: 172, // 140 (card height) + 32 (padding and spacing)
    marginBottom: 16,
  },
  horizontalScroll: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  schedulingSection: {
    flex: 1,
    paddingHorizontal: 16,
  },
});

