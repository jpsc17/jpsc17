export interface PlaylistTrack {
  id: number;
  title: string;
  artist: string;
  youtubeId: string;
  tag?: string;
}

export const PLAYLIST_TRACKS: PlaylistTrack[] = [
  { id: 1, title: "Último Romance", artist: "Los Hermanos", youtubeId: "LiDNSfVg3SU", tag: "MPB / Indie" },
  { id: 2, title: "Last Night on Earth", artist: "Green Day", youtubeId: "xg_Y7Or_hWM", tag: "Rock / Ballad" },
  { id: 3, title: "All Eyez On Me", artist: "2Pac · Big Syke", youtubeId: "zgZ52M4a_R0", tag: "Hip-Hop" },
  { id: 4, title: "Apocalypse", artist: "Cigarettes After Sex", youtubeId: "DdI598gKkKw", tag: "Dream Pop" },
  { id: 5, title: "Back To Black", artist: "Amy Winehouse", youtubeId: "rbBbQ-jldvQ", tag: "Soul / R&B" },
  { id: 6, title: "Vienna", artist: "Billy Joel", youtubeId: "irl89Gmcv8c", tag: "Classic Rock" },
  { id: 7, title: "Enemy", artist: "Imagine Dragons · JID", youtubeId: "IOrbP1OqNsg", tag: "Pop Rock / Rap" },
  { id: 8, title: "Amanhecer", artist: "BK", youtubeId: "MVeoG6Au4zE", tag: "Rap Nacional" },
  { id: 9, title: "O Que É o Amor", artist: "Arlindo Cruz", youtubeId: "CV2BBEwgls4", tag: "Samba" },
  { id: 10, title: "N.I.B.", artist: "Black Sabbath", youtubeId: "nJYdDmUvgok", tag: "Heavy Metal" },
  { id: 11, title: "Seven Nation Army", artist: "The White Stripes", youtubeId: "D_QLxj8jCF0", tag: "Garage Rock" },
  { id: 12, title: "Beretta (De Los Cerros La Escuela)", artist: "El De Las R's", youtubeId: "L-j0dPp-9wA", tag: "Corrido Tumbado" },
  { id: 13, title: "Can't Take My Eyes Off You (I Love You Baby)", artist: "Frank Sinatra", youtubeId: "AiIBKcd4m5Q", tag: "Jazz / Classic Pop" },
];
