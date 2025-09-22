import { Image } from 'expo-image';
import { StyleSheet, FlatList, TouchableOpacity, Dimensions } from 'react-native';
import { useEffect, useState } from 'react';
import { router } from 'expo-router';
import { useColorScheme } from '@/hooks/use-color-scheme';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Conference, databaseService } from '@/services/database';

const { width } = Dimensions.get('window');

export default function ConferencesScreen() {
  const [conferences, setConferences] = useState<Conference[]>([]);
  const [loading, setLoading] = useState(true);
  const colorScheme = useColorScheme();

  useEffect(() => {
    loadConferences();
  }, []);

  const loadConferences = async () => {
    try {
      await databaseService.init();
      // Forzar reset para actualizar las imágenes problemáticas
      await databaseService.resetDatabase();
      const finalData = await databaseService.getAllConferences();
      setConferences(finalData);
    } catch (error) {
      console.error('Error loading conferences:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderConference = ({ item }: { item: Conference }) => (
    <TouchableOpacity
      style={[
        styles.conferenceCard,
        { backgroundColor: colorScheme === 'dark' ? '#2C3E50' : '#FFFFFF' }
      ]}
      onPress={() => router.push(`/conference/${item.id}`)}
    >
      <Image
        source={{ uri: item.image }}
        style={styles.conferenceImage}
        contentFit="cover"
        placeholder="🍺"
      />
      <ThemedView style={styles.conferenceInfo}>
        <ThemedText
          numberOfLines={2}
          style={[
            styles.conferenceTitle,
            { color: colorScheme === 'dark' ? '#FFFFFF' : '#2C3E50' }
          ]}
        >
          {item.title}
        </ThemedText>
        <ThemedText
          style={[
            styles.speaker,
            { color: colorScheme === 'dark' ? '#BDC3C7' : '#7F8C8D' }
          ]}
        >
          👤 {item.speaker}
        </ThemedText>
        <ThemedText style={styles.time}>
          🕒 {item.startTime} - {item.endTime}
        </ThemedText>
      </ThemedView>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <ThemedView style={styles.mainContainer}>
        <ThemedView style={styles.headerFixed}>
          <ThemedText type="title" style={styles.headerTitle}>ConfBeer 2025</ThemedText>
        </ThemedView>
        <ThemedView style={styles.loadingContainer}>
          <ThemedText>Cargando conferencias...</ThemedText>
        </ThemedView>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.mainContainer}>
      <ThemedView style={styles.headerFixed}>
        <ThemedText type="title" style={styles.headerTitle}>ConfBeer 2025</ThemedText>
        <ThemedText style={styles.headerSubtitle}>Conferencias de Cerveceros Artesanales</ThemedText>
      </ThemedView>

      <FlatList
        data={conferences}
        renderItem={renderConference}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        style={styles.flatList}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  headerFixed: {
    backgroundColor: '#F4A261',
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
    marginTop: 8,
    opacity: 0.9,
  },
  flatList: {
    flex: 1,
    paddingHorizontal: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    paddingTop: 16,
    paddingBottom: 20,
  },
  row: {
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },
  conferenceCard: {
    width: (width - 56) / 2,
    marginBottom: 20,
    marginHorizontal: 4,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  conferenceImage: {
    width: '100%',
    height: 140,
  },
  conferenceInfo: {
    padding: 16,
    minHeight: 120,
    justifyContent: 'space-between',
  },
  conferenceTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 8,
    lineHeight: 20,
    color: '#2C3E50',
  },
  speaker: {
    fontSize: 13,
    marginBottom: 6,
    color: '#7F8C8D',
    fontWeight: '500',
  },
  time: {
    fontSize: 12,
    fontWeight: '600',
    color: '#E67E22',
    backgroundColor: '#FDF2E9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    textAlign: 'center',
    alignSelf: 'flex-start',
  },
});
