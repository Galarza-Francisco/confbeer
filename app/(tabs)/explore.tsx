import { Ionicons } from '@expo/vector-icons';
import { Dimensions, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

const { width, height } = Dimensions.get('window');

export default function MapScreen() {
  const eventLocation = {
    latitude: -34.57965,
    longitude: -58.42049,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#2E8B57', dark: '#1F5F3F' }}
      headerImage={
        <ThemedView style={styles.headerContainer}>
          <Ionicons name="location" size={60} color="#FFFFFF" />
          <ThemedText type="title" style={styles.headerTitle}>
            Ubicación del Evento
          </ThemedText>
        </ThemedView>
      }>
      <ThemedView style={styles.container}>
        <ThemedView style={styles.infoContainer}>
          <ThemedText type="subtitle" style={styles.venueTitle}>
            Centro de Convenciones ConfBeer
          </ThemedText>
          <ThemedText style={styles.address}>
           Av. Sarmiento 2704, C1425 Cdad. Autónoma de Buenos Aires
          </ThemedText>
          <ThemedText style={styles.description}>
            El evento se realizará en el predio de La Rural,
            ubicado en Buenos Aires. El lugar cuenta con todas las
            facilidades necesarias para disfrutar de las conferencias y degustaciones.
          </ThemedText>
        </ThemedView>

        <ThemedView style={styles.mapContainer}>
          <WebView
            style={styles.map}
            source={{
              html: `
                <!DOCTYPE html>
                <html>
                <head>
                  <meta name="viewport" content="width=device-width, initial-scale=1.0">
                  <style>
                    body {
                      margin: 0;
                      padding: 0;
                      font-family: Arial, sans-serif;
                    }
                    #map {
                      height: 100vh;
                      width: 100%;
                    }
                    #loading {
                      position: absolute;
                      top: 50%;
                      left: 50%;
                      transform: translate(-50%, -50%);
                      font-size: 16px;
                      color: #666;
                    }
                  </style>
                </head>
                <body>
                  <div id="loading">Cargando mapa...</div>
                  <div id="map"></div>
                  <script>
                    function initMap() {
                      document.getElementById('loading').style.display = 'none';

                      const location = { lat: ${eventLocation.latitude}, lng: ${eventLocation.longitude} };
                      const map = new google.maps.Map(document.getElementById("map"), {
                        zoom: 16,
                        center: location,
                        mapTypeId: 'roadmap',
                        disableDefaultUI: false,
                        gestureHandling: 'cooperative'
                      });

                      const marker = new google.maps.Marker({
                        position: location,
                        map: map,
                        title: "ConfBeer 2025",
                        animation: google.maps.Animation.DROP
                      });

                      const infoWindow = new google.maps.InfoWindow({
                        content: \`
                          <div style="padding: 10px; text-align: center;">
                            <h3 style="margin: 0; color: #E76F51;">ConfBeer 2025</h3>
                            <p style="margin: 5px 0; color: #666;">Centro de Convenciones</p>
                            <p style="margin: 0; font-size: 12px; color: #999;">Av. Sarmiento 2704, C1425 Cdad. Autónoma de, Buenos Aires</p>
                          </div>
                        \`
                      });

                      marker.addListener('click', () => {
                        infoWindow.open(map, marker);
                      });

                      // Mostrar info window automáticamente
                      setTimeout(() => {
                        infoWindow.open(map, marker);
                      }, 1000);
                    }

                    function handleError() {
                      document.getElementById('loading').innerHTML = 'Error al cargar el mapa. Verifica tu conexión a internet.';
                    }
                  </script>
                  <script
                    src="https://maps.googleapis.com/maps/api/js?key=AIzaSyDd4dYWCjH-UCwT-phBjj8SmWmpoe5Q8qs&callback=initMap&libraries=&v=weekly"
                    async
                    defer
                    onerror="handleError()">
                  </script>
                </body>
                </html>
              `
            }}
            javaScriptEnabled={true}
            domStorageEnabled={true}
            startInLoadingState={true}
            renderLoading={() => (
              <ThemedView style={styles.mapLoadingContainer}>
                <ThemedText>Cargando mapa...</ThemedText>
              </ThemedView>
            )}
          />
        </ThemedView>

        <ThemedView style={styles.transportInfo}>
          <ThemedText type="subtitle" style={styles.transportTitle}>
            Cómo llegar
          </ThemedText>

          <ThemedView style={styles.transportOption}>
            <Ionicons name="car" size={24} color="#666" />
            <ThemedView style={styles.transportText}>
              <ThemedText style={styles.transportMethod}>En Auto</ThemedText>
              <ThemedText style={styles.transportDetail}>
                Estacionamiento disponible en el lugar
              </ThemedText>
            </ThemedView>
          </ThemedView>

          <ThemedView style={styles.transportOption}>
            <Ionicons name="train" size={24} color="#666" />
            <ThemedView style={styles.transportText}>
              <ThemedText style={styles.transportMethod}>Transporte Público</ThemedText>
              <ThemedText style={styles.transportDetail}>
                Colectivos: 194 - 152 - 39 - 29
              </ThemedText>
            </ThemedView>
          </ThemedView>

          <ThemedView style={styles.transportOption}>
            <Ionicons name="walk" size={24} color="#666" />
            <ThemedView style={styles.transportText}>
              <ThemedText style={styles.transportMethod}>A pie</ThemedText>
              <ThemedText style={styles.transportDetail}>
                5 minutos caminando desde El Jardín botánico Carlos Thays.
              </ThemedText>
            </ThemedView>
          </ThemedView>
        </ThemedView>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginTop: 10,
  },
  infoContainer: {
    padding: 20,
  },
  venueTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  address: {
    fontSize: 16,
    marginBottom: 12,
    opacity: 0.7,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    opacity: 0.8,
  },
  mapContainer: {
    height: 300,
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  map: {
    width: '100%',
    height: '100%',
  },
  mapLoadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
  },
  transportInfo: {
    padding: 20,
  },
  transportTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  transportOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 16,
  },
  transportText: {
    flex: 1,
  },
  transportMethod: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  transportDetail: {
    fontSize: 14,
    opacity: 0.7,
  },
});
