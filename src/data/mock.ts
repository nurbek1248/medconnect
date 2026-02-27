export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  reviews: number;
  experience: number;
  image: string;
  about: string;
  location: string;
  isOnline: boolean;
}

export interface Specialty {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export const specialties: Specialty[] = [
  { id: '1', name: 'Cardio', icon: 'Heart', color: 'bg-red-100 text-red-600' },
  { id: '2', name: 'Nephro', icon: 'Activity', color: 'bg-orange-100 text-orange-600' },
  { id: '3', name: 'Pulmo', icon: 'Wind', color: 'bg-blue-100 text-blue-600' },
  { id: '4', name: 'Gastro', icon: 'Stomach', color: 'bg-yellow-100 text-yellow-600' },
  { id: '5', name: 'Opthal', icon: 'Eye', color: 'bg-teal-100 text-teal-600' },
  { id: '6', name: 'Neuro', icon: 'Brain', color: 'bg-purple-100 text-purple-600' },
];

export const doctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Nilufar Ahmedova',
    specialty: 'Cardio',
    rating: 4.85,
    reviews: 255,
    experience: 12,
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=300&h=300',
    about: 'Doktor Nilufar Ahmedova kardiologiya sohasida 12 yillik tajribaga ega. U yurak-qon tomir kasalliklarini davolash va oldini olish bo\'yicha yetakchi mutaxassisdir.',
    location: 'Toshkent sh., Yunusobod tumani, 4-mavze',
    isOnline: true,
  },
  {
    id: '2',
    name: 'Dr. Jasur Karimov',
    specialty: 'Neuro',
    rating: 4.55,
    reviews: 180,
    experience: 8,
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=300&h=300',
    about: 'Dr. Jasur Karimov nevrologiya sohasida zamonaviy usullar bilan davolash bo\'yicha mutaxassis.',
    location: 'Samarqand sh., Registon ko\'chasi',
    isOnline: false,
  },
  {
    id: '3',
    name: 'Dr. Malika Saidova',
    specialty: 'Opthal',
    rating: 4.9,
    reviews: 312,
    experience: 15,
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300&h=300',
    about: 'Ko\'z kasalliklari bo\'yicha yuqori malakali jarroh va diagnostik.',
    location: 'Buxoro sh., Bahouddin Naqshband ko\'chasi',
    isOnline: true,
  },
  {
    id: '4',
    name: 'Dr. Aziz Mansurov',
    specialty: 'Gastro',
    rating: 4.7,
    reviews: 145,
    experience: 6,
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300&h=300',
    about: 'Oshqozon-ichak tizimi kasalliklarini davolash bo\'yicha yosh va iqtidorli mutaxassis.',
    location: 'Farg\'ona sh., Mustaqillik ko\'chasi',
    isOnline: true,
  }
];
