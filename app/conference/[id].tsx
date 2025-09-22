import { Image } from 'expo-image';
import { StyleSheet, ScrollView, Dimensions } from 'react-native';
import { useEffect, useState } from 'react';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Conference, databaseService } from '@/services/database';

const { width } = Dimensions.get('window');

export default function ConferenceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [conference, setConference] = useState<Conference | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadConference();
  }, [id]);

  const loadConference = async () => {
    try {
      await databaseService.init();
      if (id) {
        const data = await databaseService.getConferenceById(parseInt(id));
        setConference(data);
      }
    } catch (error) {
      console.error('Error loading conference:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ThemedText>Cargando conferencia...</ThemedText>
      </ThemedView>
    );
  }

  if (!conference) {
    return (
      <ThemedView style={styles.errorContainer}>
        <ThemedText>Conferencia no encontrada</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <ThemedView style={styles.imageContainer}>
        <Image
          source={{ uri: conference.image }}
          style={styles.conferenceImage}
          contentFit="cover"
          placeholder="🍺"
        />
      </ThemedView>

      <ThemedView style={styles.content}>
        <ThemedText type="title" style={styles.title}>
          {conference.title}
        </ThemedText>

        <ThemedView style={styles.infoRow}>
          <Ionicons name="person" size={20} color="#666" />
          <ThemedText style={styles.infoText}>
            {conference.speaker}
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.infoRow}>
          <Ionicons name="time" size={20} color="#666" />
          <ThemedText style={styles.infoText}>
            {conference.startTime} - {conference.endTime}
          </ThemedText>
        </ThemedView>

        {conference.description && (
          <ThemedView style={styles.descriptionContainer}>
            <ThemedText type="subtitle" style={styles.descriptionTitle}>
              Descripción
            </ThemedText>
            <ThemedText style={styles.description}>
              {conference.description}
            </ThemedText>
          </ThemedView>
        )}
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageContainer: {
    width: '100%',
    height: 250,
  },
  conferenceImage: {
    width: '100%',
    height: '100%',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    lineHeight: 32,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 10,
  },
  infoText: {
    fontSize: 16,
    flex: 1,
  },
  descriptionContainer: {
    marginTop: 24,
  },
  descriptionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    opacity: 0.8,
  },
});