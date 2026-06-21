export interface Club {
  id: string;
  name: string;
  league: string;
  country: string;
  budget: number; // in millions
  youthRating: number; // out of 100
  style: string;
  logoColor: string;
}

export const clubsData: Club[] = [
  { id: 'c-1', name: 'Southampton', league: 'Premier League', country: 'England', budget: 45, youthRating: 88, style: 'Possession', logoColor: '#d71920' },
  { id: 'c-2', name: 'FC Tokyo', league: 'J1 League', country: 'Japan', budget: 15, youthRating: 82, style: 'Counter Attack', logoColor: '#00479b' },
  { id: 'c-3', name: 'Borussia M.Gladbach', league: 'Bundesliga', country: 'Germany', budget: 35, youthRating: 85, style: 'Gegenpressing', logoColor: '#000000' },
  { id: 'c-4', name: 'FC Barcelona', league: 'La Liga', country: 'Spain', budget: 200, youthRating: 95, style: 'Tiki-Taka', logoColor: '#a50044' },
];

export interface Country {
  id: string;
  name: string;
  fifaRank: number;
  playStyle: string;
  topProspects: number;
}

export const countriesData: Country[] = [
  { id: 'n-1', name: 'Japan', fifaRank: 17, playStyle: 'High Tempo', topProspects: 24 },
  { id: 'n-2', name: 'South Korea', fifaRank: 22, playStyle: 'Physical', topProspects: 18 },
  { id: 'n-3', name: 'Australia', fifaRank: 24, playStyle: 'Direct', topProspects: 12 },
];
