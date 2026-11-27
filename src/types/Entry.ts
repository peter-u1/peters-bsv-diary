export type EntryPhoto = {
  name: string;
  mimeType: string;
  dataUrl: string;
};

export type EntryAudio = {
  name: string;
  mimeType: string;
  dataUrl: string;
  /** Länge in Sekunden */
  seconds: number;
};

export type Diary = {
  id: string;
  name: string;
};

export const DEFAULT_DIARY: Diary = {
  id: "main",
  name: "Tagebuch",
};

export type Entry = {
  id: string;
  /** Zu welchem Tagebuch der Eintrag gehört (fehlt = Standard-Tagebuch) */
  diaryId?: string;
  text: string;
  createdAt: string;
  updatedAt?: string;
  /** true = aktueller Stand ist auf der Chain */
  synced?: boolean;
  /** false = war noch nie auf der Chain (fehlt = unbekannt) */
  onChain?: boolean;
  /** Gelöscht – wird als "Grabstein" hochgeladen, damit er überall verschwindet */
  deleted?: boolean;
  /** Bis zu MAX_AUDIOS Sprachaufnahmen */
  audios?: EntryAudio[];
  /** Bis zu MAX_PHOTOS Fotos */
  photos?: EntryPhoto[];
  /** Altes Format (ein Foto) – wird nur noch gelesen */
  photo?: EntryPhoto;
};

export const MAX_PHOTOS = 10;
export const MAX_AUDIOS = 3;

/** Fotos eines Eintrags – egal ob im neuen oder alten Format gespeichert */
export const photosOf = (entry: Entry): EntryPhoto[] =>
  entry.photos && entry.photos.length > 0
    ? entry.photos.slice(0, MAX_PHOTOS)
    : entry.photo
      ? [entry.photo]
      : [];
const WOCHENTAGE = ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"];

/** "27.11.2026, 14:10:00" → "Fr, 27.11.2026, 14:10:00" (nur für die Anzeige, gespeichert bleibt das Datum ohne Tag) */
export const withWeekday = (date: string): string => {
  const match = date.match(/(\d{1,2})\.\s*(\d{1,2})\.\s*(\d{4})/);

  if (!match) {
    return date;
  }

  const [, day, month, year] = match;
  const weekday = new Date(Number(year), Number(month) - 1, Number(day)).getDay();

  return `${WOCHENTAGE[weekday]}, ${date}`;
};
