import * as SQLite from 'expo-sqlite';

export interface Conference {
  id: number;
  title: string;
  speaker: string;
  startTime: string;
  endTime: string;
  image: string;
  description?: string;
}

class DatabaseService {
  private db: SQLite.SQLiteDatabase | null = null;

  async init() {
    this.db = await SQLite.openDatabaseAsync('confbeer.db');
    await this.createTables();
    await this.seedData();
  }

  async resetDatabase() {
    if (!this.db) return;
    await this.db.runAsync('DELETE FROM conferences');
    await this.seedData();
  }

  private async createTables() {
    if (!this.db) return;

    await this.db.execAsync(`
      CREATE TABLE IF NOT EXISTS conferences (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        speaker TEXT NOT NULL,
        startTime TEXT NOT NULL,
        endTime TEXT NOT NULL,
        image TEXT NOT NULL,
        description TEXT
      );
    `);
  }

  private async seedData() {
    if (!this.db) return;

    // Verificar si ya existen datos
    const count = await this.db.getFirstAsync<{ count: number }>('SELECT COUNT(*) as count FROM conferences');

    // Solo insertar si no hay datos O si queremos actualizar las imágenes
    if (count?.count === 0) {
      const conferences: Omit<Conference, 'id'>[] = [
        {
          title: "IPA: El Arte de los Lúpulos",
          speaker: "María González",
          startTime: "09:00",
          endTime: "10:30",
          image: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=300&h=200&fit=crop&crop=center",
          description: "Exploraremos las técnicas tradicionales y modernas para crear cervezas IPA excepcionales."
        },
        {
          title: "Fermentación Artesanal",
          speaker: "Carlos Rodríguez",
          startTime: "11:00",
          endTime: "12:30",
          image: "https://images.unsplash.com/photo-1436076863939-06870fe779c2?w=300&h=200&fit=crop&crop=center",
          description: "Los secretos de la fermentación perfecta para cervezas artesanales."
        },
        {
          title: "Cervezas Belgas Tradicionales",
          speaker: "Ana Martínez",
          startTime: "13:30",
          endTime: "15:00",
          image: "https://images.unsplash.com/photo-1618885472179-5e474019f2a9?w=300&h=200&fit=crop&crop=center",
          description: "Un recorrido por las técnicas ancestrales de elaboración belga."
        },
        {
          title: "Maridaje Cervecero",
          speaker: "Diego López",
          startTime: "15:30",
          endTime: "17:00",
          image: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=300&h=200&fit=crop&crop=center",
          description: "Cómo combinar cervezas artesanales con diferentes tipos de comida."
        },
        {
          title: "Lagers Alemanas",
          speaker: "Isabel García",
          startTime: "17:30",
          endTime: "19:00",
          image: "https://images.unsplash.com/photo-1571613316887-6f8d5cbf7ef7?w=300&h=200&fit=crop&crop=center",
          description: "La tradición alemana en la elaboración de cervezas lager."
        },
        {
          title: "Stouts y Porters",
          speaker: "Roberto Fernández",
          startTime: "09:00",
          endTime: "10:30",
          image: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=300&h=200&fit=crop&crop=center",
          description: "Las cervezas oscuras más populares y sus técnicas de elaboración."
        },
        {
          title: "Innovación en Cerveza Artesanal",
          speaker: "Laura Sánchez",
          startTime: "11:00",
          endTime: "12:30",
          image: "https://images.unsplash.com/photo-1504502350688-00f5d59bbdeb?w=300&h=200&fit=crop&crop=center",
          description: "Nuevas tendencias y técnicas innovadoras en la cervecería artesanal."
        },
        {
          title: "Control de Calidad",
          speaker: "Miguel Torres",
          startTime: "13:30",
          endTime: "15:00",
          image: "https://images.unsplash.com/photo-1559526324-c1f275fbfa32?w=300&h=200&fit=crop&crop=center",
          description: "Métodos profesionales para asegurar la calidad en cada lote."
        },
        {
          title: "Cervezas de Temporada",
          speaker: "Carmen Ruiz",
          startTime: "15:30",
          endTime: "17:00",
          image: "https://images.unsplash.com/photo-1558642891-54be180ea339?w=300&h=200&fit=crop&crop=center",
          description: "Elaboración de cervezas especiales para cada época del año."
        },
        {
          title: "Emprendimiento Cervecero",
          speaker: "Alejandro Vega",
          startTime: "17:30",
          endTime: "19:00",
          image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=300&h=200&fit=crop&crop=center",
          description: "Cómo convertir tu pasión por la cerveza en un negocio exitoso."
        }
      ];

      for (const conference of conferences) {
        await this.db.runAsync(
          'INSERT INTO conferences (title, speaker, startTime, endTime, image, description) VALUES (?, ?, ?, ?, ?, ?)',
          [conference.title, conference.speaker, conference.startTime, conference.endTime, conference.image, conference.description || '']
        );
      }
    }
  }

  async getAllConferences(): Promise<Conference[]> {
    if (!this.db) return [];

    const result = await this.db.getAllAsync<Conference>('SELECT * FROM conferences ORDER BY startTime');
    return result;
  }

  async getConferenceById(id: number): Promise<Conference | null> {
    if (!this.db) return null;

    const result = await this.db.getFirstAsync<Conference>('SELECT * FROM conferences WHERE id = ?', [id]);
    return result || null;
  }
}

export const databaseService = new DatabaseService();