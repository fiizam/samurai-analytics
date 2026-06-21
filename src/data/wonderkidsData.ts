export interface Wonderkid {
  id: string;
  name: string;
  age: number;
  club: string;
  position: string;
  marketValue: number; // in millions
  minutesPlayed: number;
  goals: number;
  assists: number;
  xG: number;
  xA: number;
  potentialScore: number; // out of 100
  aiRating: number; // out of 100
  transferPrediction: string;
  radarData: { subject: string, A: number, fullMark: number }[];
}

export const wonderkidsData: Wonderkid[] = [
  {
    id: 'wk-1',
    name: 'Kuryu Matsuki',
    age: 21,
    club: 'Southampton (Loaned to Go Ahead Eagles)',
    position: 'CM/AM',
    marketValue: 8.5,
    minutesPlayed: 2450,
    goals: 7,
    assists: 9,
    xG: 6.8,
    xA: 8.2,
    potentialScore: 89,
    aiRating: 85,
    transferPrediction: 'Recall to Southampton First Team (2027)',
    radarData: [
      { subject: 'Passing', A: 85, fullMark: 100 },
      { subject: 'Vision', A: 88, fullMark: 100 },
      { subject: 'Tackling', A: 75, fullMark: 100 },
      { subject: 'Pace', A: 72, fullMark: 100 },
      { subject: 'Shooting', A: 80, fullMark: 100 },
      { subject: 'Stamina', A: 92, fullMark: 100 },
    ]
  },
  {
    id: 'wk-2',
    name: 'Shio Fukuda',
    age: 20,
    club: 'Borussia Mönchengladbach',
    position: 'ST',
    marketValue: 4.2,
    minutesPlayed: 1120,
    goals: 12,
    assists: 2,
    xG: 10.5,
    xA: 1.8,
    potentialScore: 88,
    aiRating: 81,
    transferPrediction: 'Loan to 2. Bundesliga (2026)',
    radarData: [
      { subject: 'Finishing', A: 89, fullMark: 100 },
      { subject: 'Positioning', A: 86, fullMark: 100 },
      { subject: 'Heading', A: 78, fullMark: 100 },
      { subject: 'Pace', A: 82, fullMark: 100 },
      { subject: 'Passing', A: 65, fullMark: 100 },
      { subject: 'Dribbling', A: 75, fullMark: 100 },
    ]
  },
  {
    id: 'wk-3',
    name: 'Niko Takahashi',
    age: 18,
    club: 'FC Barcelona Juvenil A',
    position: 'LB',
    marketValue: 2.1,
    minutesPlayed: 1800,
    goals: 1,
    assists: 8,
    xG: 0.8,
    xA: 6.5,
    potentialScore: 92,
    aiRating: 78,
    transferPrediction: 'Promotion to Barça Atlètic',
    radarData: [
      { subject: 'Crossing', A: 86, fullMark: 100 },
      { subject: 'Pace', A: 88, fullMark: 100 },
      { subject: 'Tackling', A: 76, fullMark: 100 },
      { subject: 'Passing', A: 84, fullMark: 100 },
      { subject: 'Stamina', A: 82, fullMark: 100 },
      { subject: 'Dribbling', A: 80, fullMark: 100 },
    ]
  },
  {
    id: 'wk-4',
    name: 'Gaku Nawata',
    age: 17,
    club: 'Kamimura Gakuen High School',
    position: 'AM/ST',
    marketValue: 0.8,
    minutesPlayed: 2100,
    goals: 24,
    assists: 15,
    xG: 21.2,
    xA: 12.5,
    potentialScore: 94,
    aiRating: 75,
    transferPrediction: 'Move to J1 League Top Club (2027)',
    radarData: [
      { subject: 'Dribbling', A: 91, fullMark: 100 },
      { subject: 'Finishing', A: 88, fullMark: 100 },
      { subject: 'Vision', A: 85, fullMark: 100 },
      { subject: 'Pace', A: 84, fullMark: 100 },
      { subject: 'Physical', A: 60, fullMark: 100 },
      { subject: 'Free Kicks', A: 92, fullMark: 100 },
    ]
  },
  {
    id: 'wk-5',
    name: 'Keisuke Goto',
    age: 19,
    club: 'RSC Anderlecht (Loan)',
    position: 'ST',
    marketValue: 3.5,
    minutesPlayed: 1450,
    goals: 8,
    assists: 3,
    xG: 7.2,
    xA: 2.1,
    potentialScore: 86,
    aiRating: 79,
    transferPrediction: 'Permanent Move to Anderlecht',
    radarData: [
      { subject: 'Heading', A: 92, fullMark: 100 },
      { subject: 'Finishing', A: 84, fullMark: 100 },
      { subject: 'Hold-up Play', A: 85, fullMark: 100 },
      { subject: 'Pace', A: 70, fullMark: 100 },
      { subject: 'Passing', A: 68, fullMark: 100 },
      { subject: 'Positioning', A: 82, fullMark: 100 },
    ]
  },
  {
    id: 'wk-6',
    name: 'Ryotaro Araki',
    age: 22,
    club: 'FC Tokyo',
    position: 'AM',
    marketValue: 5.0,
    minutesPlayed: 2600,
    goals: 10,
    assists: 12,
    xG: 8.5,
    xA: 10.2,
    potentialScore: 85,
    aiRating: 83,
    transferPrediction: 'Transfer to Eredivisie/Pro League',
    radarData: [
      { subject: 'Vision', A: 89, fullMark: 100 },
      { subject: 'Passing', A: 88, fullMark: 100 },
      { subject: 'Agility', A: 86, fullMark: 100 },
      { subject: 'Finishing', A: 78, fullMark: 100 },
      { subject: 'Physical', A: 65, fullMark: 100 },
      { subject: 'Stamina', A: 80, fullMark: 100 },
    ]
  },
  {
    id: 'wk-7',
    name: 'Kenshin Yasuda',
    age: 19,
    club: 'Oita Trinita',
    position: 'CB',
    marketValue: 1.2,
    minutesPlayed: 2800,
    goals: 2,
    assists: 1,
    xG: 1.5,
    xA: 0.5,
    potentialScore: 84,
    aiRating: 76,
    transferPrediction: 'Move to J1 League (2026)',
    radarData: [
      { subject: 'Tackling', A: 85, fullMark: 100 },
      { subject: 'Positioning', A: 84, fullMark: 100 },
      { subject: 'Heading', A: 82, fullMark: 100 },
      { subject: 'Pace', A: 76, fullMark: 100 },
      { subject: 'Passing', A: 78, fullMark: 100 },
      { subject: 'Aggression', A: 80, fullMark: 100 },
    ]
  },
  {
    id: 'wk-8',
    name: 'Yutaro Oda',
    age: 22,
    club: 'Heart of Midlothian',
    position: 'RW/LW',
    marketValue: 4.8,
    minutesPlayed: 2100,
    goals: 9,
    assists: 6,
    xG: 7.8,
    xA: 5.2,
    potentialScore: 85,
    aiRating: 82,
    transferPrediction: 'Move to English Championship/Premier League',
    radarData: [
      { subject: 'Pace', A: 92, fullMark: 100 },
      { subject: 'Dribbling', A: 86, fullMark: 100 },
      { subject: 'Finishing', A: 80, fullMark: 100 },
      { subject: 'Crossing', A: 78, fullMark: 100 },
      { subject: 'Physical', A: 72, fullMark: 100 },
      { subject: 'Stamina', A: 84, fullMark: 100 },
    ]
  }
];
