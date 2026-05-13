import { Room } from './types';

export const INITIAL_ROOMS: Room[] = [
  {
    id: 'kitchen',
    name: 'Mutfak',
    description: 'Mutfaktaki su israfını durdurma zamanı!',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800',
    tasks: [
      {
        id: 'leaky_faucet',
        name: 'Damlatan Musluk',
        description: 'Musluğu iyice sık!',
        literSaving: 15,
        isCompleted: false,
        position: { x: 35, y: 45 },
        icon: 'Droplet',
        fact: 'Damlatan bir musluk günde 30 litreden fazla su israfına neden olabilir!',
        question: 'Damlatan bir musluk günde yaklaşık ne kadar su israf edebilir?',
        options: ['5 Litre', '10 Litre', '30 Litre', '50 Litre'],
        correctAnswer: 2
      },
      {
        id: 'dishwasher_half_full',
        name: 'Yarım Bulaşık Makinesi',
        description: 'Tam dolmadan çalıştırma!',
        literSaving: 40,
        isCompleted: false,
        position: { x: 65, y: 70 },
        icon: 'WashingMachine',
        fact: 'Bulaşık makinesini tam doldurup çalıştırmak, elde yıkamaya göre %80 daha az su harcar.',
        question: 'Bulaşık makinesini ne zaman çalıştırmak en verimlidir?',
        options: ['Birkaç tabak kirlendiğinde', 'Tam dolduğunda', 'Her öğünden sonra', 'Haftada bir'],
        correctAnswer: 1
      },
      {
        id: 'wash_veggies_bowl',
        name: 'Sebze Yıkama Kabı',
        description: 'Akan su yerine kap kullan.',
        literSaving: 10,
        isCompleted: false,
        position: { x: 50, y: 55 },
        icon: 'Utensils',
        fact: 'Sebzeleri su dolu bir kapta yıkamak, akan su altında yıkamaya göre haftada 50 litre tasarruf sağlar.',
        question: 'Sebzeleri nasıl yıkamak daha fazla su tasarrufu sağlar?',
        options: ['Akan su altında', 'Sıcak suyla', 'Su dolu bir kapta', 'Yıkamadan silerek'],
        correctAnswer: 2
      }
    ]
  },
  {
    id: 'bathroom',
    name: 'Banyo',
    description: 'Banyoda saklanan sızıntıları bul!',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
    tasks: [
      {
        id: 'running_toilet',
        name: 'Akan Sifon',
        description: 'Sifonu tamir et.',
        literSaving: 100,
        isCompleted: false,
        position: { x: 30, y: 60 },
        icon: 'ShowerHead',
        fact: 'Bozuk bir sifon günde yüzlerce litre suyu boşa akıtabilir.',
        question: 'Bozuk bir sifon için aşağıdakilerden hangisi doğrudur?',
        options: ['Az su harcar', 'Günde yüzlerce litre su israf edebilir', 'Önemsizdir', 'Bitkileri sular'],
        correctAnswer: 1
      },
      {
        id: 'brushing_teeth',
        name: 'Diş Fırçalama',
        description: 'Fırçalarken musluğu kapat.',
        literSaving: 12,
        isCompleted: false,
        position: { x: 70, y: 40 },
        icon: 'GlassWater',
        fact: 'Dişlerinizi fırçalarken musluğu kapatmak, her seferinde 12 litre su tasarrufu sağlar.',
        question: 'Diş fırçalarken musluğu kapatmak her seferinde kaç litre tasarruf sağlar?',
        options: ['2 Litre', '5 Litre', '12 Litre', '20 Litre'],
        correctAnswer: 2
      },
      {
        id: 'long_shower',
        name: 'Uzun Duş',
        description: 'Duş süresini kısalt.',
        literSaving: 50,
        isCompleted: false,
        position: { x: 50, y: 30 },
        icon: 'Bath',
        fact: 'Duş süresini 1 dakika kısaltmak yılda 4000 litre su kurtarır!',
        question: 'Duş süresini sadece 1 dakika kısaltmak yılda yaklaşık ne kadar su kurtarır?',
        options: ['500 Litre', '1000 Litre', '2500 Litre', '4000 Litre'],
        correctAnswer: 3
      }
    ]
  },
  {
    id: 'garden',
    name: 'Bahçe',
    description: 'Doğayı koruyarak sula!',
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=800',
    tasks: [
      {
        id: 'water_at_night',
        name: 'Gece Sulama',
        description: 'Buharlaşmayı önlemek için gece sula.',
        literSaving: 30,
        isCompleted: false,
        position: { x: 50, y: 80 },
        icon: 'Moon',
        fact: 'Bahçeyi güneş tepedeyken değil, akşam veya sabah erken sulamak suyun buharlaşmasını önler.',
        question: 'Bahçeyi sulamak için en verimli zaman hangisidir?',
        options: ['Öğle sıcağında', 'Akşam veya sabah erken', 'Güneş batarken', 'Her saatte'],
        correctAnswer: 1
      },
      {
        id: 'wash_car_bucket',
        name: 'Kova ile Araba Yıkama',
        description: 'Hortum yerine kova kullan.',
        literSaving: 150,
        isCompleted: false,
        position: { x: 20, y: 70 },
        icon: 'Car',
        fact: 'Arabayı hortum yerine kova ile yıkamak 200 litreye kadar tasarruf sağlar.',
        question: 'Arabayı kova yerine hortumla yıkamak neden kötüdür?',
        options: ['Daha temiz yapar', 'Gereksiz su israfına neden olur', 'Araba bozulur', 'Zaman kazandırır'],
        correctAnswer: 1
      },
      {
        id: 'rain_barrel',
        name: 'Yağmur Varili',
        description: 'Yağmur suyunu biriktir.',
        literSaving: 50,
        isCompleted: false,
        position: { x: 80, y: 60 },
        icon: 'CloudRain',
        fact: 'Yağmur suyu hasadı yapmak bitkileriniz için ücretsiz ve doğal su kaynağıdır.',
        question: 'Yağmur suyu hasadı ne için en uygundur?',
        options: ['İçme suyu', 'Duş almak', 'Bitki sulama', 'Yemek pişirme'],
        correctAnswer: 2
      }
    ]
  }
];
