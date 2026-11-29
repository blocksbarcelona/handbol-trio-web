import { useEffect, useMemo, useState } from "react";
import { useYouTubeVideos } from "./useYouTubeVideos.js";
import {
  ArrowLeft,
  ArrowRight,
  ArrowSquareOut,
  CalendarBlank,
  CalendarDots,
  Clock,
  EnvelopeSimple,
  Heart,
  HouseLine,
  Info,
  InstagramLogo,
  List,
  MapPin,
  Medal,
  PersonSimpleThrow,
  Play,
  ShieldCheck,
  Sparkle,
  TShirt,
  Target,
  Trophy,
  UsersThree,
  WhatsappLogo,
  YoutubeLogo,
} from "@phosphor-icons/react";
import scheduleData from "./data/isquad-schedule.json";
import { club, languageRoutes } from "./data/club.js";

const locales = {
  ca: "ca-ES",
  es: "es-ES",
  en: "en-GB",
};

const copy = {
  ca: {
    nav: ["Inici", "El club", "Calendari", "Actualitat", "Patrocini", "Contacte"],
    menu: "Obrir el menú principal",
    breadcrumbHome: "Inici",
    clubPageTitle: "Club d’handbol a Santa Margarida de Montbui",
    clubPageIntro: "El Club Handbol Montbui ofereix entrenaments i competició d’handbol a Santa Margarida de Montbui, a l’Anoia, prop d’Igualada i Vilanova del Camí. Hi participen equips de base i sèniors.",
    verifiedTeams: "Els nostres equips · Temporada 2026-2027",
    clubLocationTitle: "Àmbit local",
    clubLocationText: "Entrenem a Sant Maure, a Santa Margarida de Montbui, i formem part de la comunitat esportiva de l’Anoia.",
    contactPageTitle: "Contacte i ubicació del Club Handbol Montbui",
    contactPageIntro: "Contacta amb el club per consultar la incorporació a un equip, una sessió de prova o qualsevol dubte sobre entrenaments i partits.",
    directContact: "Contacte directe",
    postalLocation: "Adreça",
    howToArrive: "Com arribar-hi",
    fromIgualada: "Obrir la ruta des d’Igualada",
    fromVilanova: "Obrir la ruta des de Vilanova del Camí",
    viewCalendar: "Veure el calendari de partits",
    heroKicker: "Passió · Equip · Victòria",
    heroSeason: "Temporada 2026-2027",
    heroDescription: "Uneix-te al nostre equip d’handbol i viu l’emoció de l’esport en equip. Entrenaments, competició i una gran família esportiva t’esperen.",
    localIdentity: "Som un club d’handbol de Santa Margarida de Montbui, a l’Anoia, al costat d’Igualada i Vilanova del Camí.",
    join: "Uneix-te a l’Equip",
    players: "Jugadores",
    history: "Anys d’història",
    victories: "Victòries",
    season: "TEMPORADA 2026/27",
    calendarTitle: "Calendari i resultats",
    calendarSubtitle: "Tots els partits programats dels equips del club.",
    sourceNotice: "Dades reals d’iSquad. El dia i l’hora exactes s’actualitzen quan la federació els confirma.",
    updated: "Actualitzat",
    scheduledMatches: "partits programats",
    previous: "Jornada anterior",
    next: "Jornada següent",
    allTeams: "Tots els equips",
    jornada: "Jornada",
    jornadas: "Jornades",
    preseasonFallback: "La temporada encara no ha començat: mostrem els primers partits disponibles.",
    nextFallback: "Aquesta setmana no hi ha partit: mostrem la pròxima jornada amb partits.",
    currentWeek: "Partits d’aquesta setmana",
    home: "Local",
    away: "Visitant",
    opponent: "Rival",
    date: "Data",
    time: "Hora",
    venue: "Pavelló",
    timePending: "Horari pendent",
    confirmationPending: "El dia exacte i l’hora encara estan pendents de confirmació a iSquad.",
    scorePublished: "Resultat publicat a iSquad",
    scheduleConfirmed: "Horari i pavelló confirmats a iSquad",
    detailsPending: "Hi ha dades del partit pendents de confirmació a iSquad.",
    noMatch: "Sense partit aquesta jornada",
    noMatchDescription: "Aquest equip no té cap partit programat en aquesta jornada.",
    fullCalendar: "Veure tot el calendari",
    hideCalendar: "Amagar el calendari complet",
    completeCalendar: "Calendari complet",
    completeSubtitle: "Tota la temporada, amb els enllaços de cada pavelló.",
    openMaps: "Obrir a Google Maps",
    source: "Font iSquad",
    results: "Resultats",
    resultsSubtitle: "Consulta els resultats de tots els equips del club.",
    noResults: "Encara no hi ha resultats disponibles",
    noResultsDescription: "Els resultats apareixeran aquí quan comenci la temporada.",
    standingsTitle: "Classificació",
    standingsSubtitle: "Taula oficial actualitzada des d’iSquad.",
    standingsPosition: "Pos.",
    standingsTeam: "Equip",
    standingsPoints: "Pts",
    standingsPlayed: "PJ",
    standingsWon: "PG",
    standingsDrawn: "PE",
    standingsLost: "PP",
    standingsDiff: "DG",
    standingsForm: "Ratxa",
    seasonLabel: "Temporada",
    recruitmentEyebrow: "TEMPORADA 2026/27",
    recruitmentTitle: "Uneix-te a la Temporada 2026-2027!",
    recruitmentSubtitle: "Busquem nous jugadors i jugadores",
    recruitmentDescription: "Sigui quin sigui el teu nivell, al Club Handbol Montbui tenim un lloc per a tu. Vine a entrenar amb nosaltres i viu la passió de l’handbol.",
    trainingTitle: "Horaris d’entrenament",
    trainingConfirmed: "Horari confirmat",
    trainingSoon: "Horaris disponibles aviat",
    trainingSchedules: {
      "alevi": ["Dimecres · 17:15–18:30", "Divendres · 17:15–18:30"],
      "cadet-femeni-segona-a": ["Dimecres · 17:15–18:30", "Divendres · 18:15–19:30"],
      "juvenil-femeni-segona-unic": ["Dimecres · 18:15–19:30", "Divendres · 19:15–20:30"],
      "senior-masculi-tercera-b": ["Dimecres · 19:15–20:30", "Divendres · 20:15–21:30"],
      "senior-femeni-primera-a": ["Dimecres · 20:15–21:30", "Divendres · 19:15–20:30"],
    },
    womenTeam: "Equip femení",
    newWomen: "Noves jugadores",
    menTeam: "Equip masculí",
    newMen: "Nous jugadors sènior",
    interested: "M’interessa",
    shine: "ÉS EL TEU TORN DE BRILLAR!",
    features: ["Passió per l’handbol", "Esperit d’equip", "Competició i amistat", "Entrenaments per a tots els nivells"],
    interestedQuestion: "T’interessa?",
    interestedText: "Parla amb nosaltres i vine a provar un entrenament.",
    family: "LA NOSTRA FAMÍLIA",
    teamTitle: "El Nostre Equip",
    teamSubtitle: "Coneix la passió que ens mou",
    teamText: "Som més que un equip, som una família unida per la passió de l’handbol. Amb anys d’experiència i dedicació, hem construït un llegat d’excel·lència esportiva i valors humans.",
    teamImageAlt: "Jugadors i jugadores del Club Handbol Montbui al pavelló",
    values: [
      ["Excel·lència", "Busquem la perfecció en cada entrenament i partit."],
      ["Treball en Equip", "Units som més forts, junts assolim les nostres metes."],
      ["Passió", "L’amor per l’handbol ens impulsa a donar el millor."],
    ],
    live: "EL CLUB EN DIRECTE",
    news: "Actualitat",
    newsSubtitle: "No et perdis res a les nostres xarxes socials",
    officialChannel: "Canal oficial de YouTube",
    subscribe: "Subscriu-te",
    featuredVideo: "Últim vídeo",
    videosLoading: "Carregant els últims vídeos…",
    videosError: "No hem pogut carregar els vídeos. Pots consultar-los al canal de YouTube.",
    videosRefreshError: "No hem pogut actualitzar els vídeos. Mostrem l’última llista carregada.",
    videosRetry: "Torna-ho a provar",
    contact: "Contacte",
    follow: "Segueix-nos",
    contactPerson: "Contacte: Laia",
    rights: "Tots els drets reservats.",
    webCredit: "Web creada per",
    privacy: "Política de Privacitat",
    legal: "Avís Legal",
    directions: "Com arribar al Club Handbol Montbui",
    directionsText: "Ens trobaràs a l’avinguda de l’Esport, al nucli de Sant Maure de Santa Margarida de Montbui.",
  },
  es: {
    nav: ["Inicio", "El club", "Calendario", "Actualidad", "Patrocinio", "Contacto"],
    menu: "Abrir el menú principal",
    breadcrumbHome: "Inicio",
    clubPageTitle: "Club de balonmano en Santa Margarida de Montbui",
    clubPageIntro: "El Club Handbol Montbui ofrece entrenamientos y competición de balonmano en Santa Margarida de Montbui, en l’Anoia, cerca de Igualada y Vilanova del Camí. Participan equipos de base y sénior.",
    verifiedTeams: "Nuestros equipos · Temporada 2026-2027",
    clubLocationTitle: "Ámbito local",
    clubLocationText: "Entrenamos en Sant Maure, en Santa Margarida de Montbui, y formamos parte de la comunidad deportiva de l’Anoia.",
    contactPageTitle: "Contacto y ubicación del Club Handbol Montbui",
    contactPageIntro: "Contacta con el club para consultar la incorporación a un equipo, una sesión de prueba o cualquier duda sobre entrenamientos y partidos.",
    directContact: "Contacto directo",
    postalLocation: "Dirección",
    howToArrive: "Cómo llegar",
    fromIgualada: "Abrir la ruta desde Igualada",
    fromVilanova: "Abrir la ruta desde Vilanova del Camí",
    viewCalendar: "Ver el calendario de partidos",
    heroKicker: "Pasión · Equipo · Victoria",
    heroSeason: "Temporada 2026-2027",
    heroDescription: "Únete a nuestro equipo de balonmano y vive la emoción del deporte en equipo. Entrenamientos, competición y una gran familia deportiva te esperan.",
    localIdentity: "Somos un club de balonmano de Santa Margarida de Montbui, en l’Anoia, junto a Igualada y Vilanova del Camí.",
    join: "Únete al Equipo",
    players: "Jugadores",
    history: "Años de historia",
    victories: "Victorias",
    season: "TEMPORADA 2026/27",
    calendarTitle: "Calendario y resultados",
    calendarSubtitle: "Todos los partidos programados de los equipos del club.",
    sourceNotice: "Datos reales de iSquad. El día y la hora exactos se actualizan cuando la federación los confirma.",
    updated: "Actualizado",
    scheduledMatches: "partidos programados",
    previous: "Jornada anterior",
    next: "Jornada siguiente",
    allTeams: "Todos los equipos",
    jornada: "Jornada",
    jornadas: "Jornadas",
    preseasonFallback: "La temporada todavía no ha empezado: mostramos los primeros partidos disponibles.",
    nextFallback: "Esta semana no hay partido: mostramos la próxima jornada con partidos.",
    currentWeek: "Partidos de esta semana",
    home: "Local",
    away: "Visitante",
    opponent: "Rival",
    date: "Fecha",
    time: "Hora",
    venue: "Pabellón",
    timePending: "Horario pendiente",
    confirmationPending: "El día exacto y la hora todavía están pendientes de confirmación en iSquad.",
    scorePublished: "Resultado publicado en iSquad",
    scheduleConfirmed: "Horario y pabellón confirmados en iSquad",
    detailsPending: "Hay datos del partido pendientes de confirmación en iSquad.",
    noMatch: "Sin partido en esta jornada",
    noMatchDescription: "Este equipo no tiene ningún partido programado en esta jornada.",
    fullCalendar: "Ver todo el calendario",
    hideCalendar: "Ocultar el calendario completo",
    completeCalendar: "Calendario completo",
    completeSubtitle: "Toda la temporada, con los enlaces de cada pabellón.",
    openMaps: "Abrir en Google Maps",
    source: "Fuente iSquad",
    results: "Resultados",
    resultsSubtitle: "Consulta los resultados de todos los equipos del club.",
    noResults: "Todavía no hay resultados disponibles",
    noResultsDescription: "Los resultados aparecerán aquí cuando empiece la temporada.",
    standingsTitle: "Clasificación",
    standingsSubtitle: "Tabla oficial actualizada desde iSquad.",
    standingsPosition: "Pos.",
    standingsTeam: "Equipo",
    standingsPoints: "Pts",
    standingsPlayed: "PJ",
    standingsWon: "PG",
    standingsDrawn: "PE",
    standingsLost: "PP",
    standingsDiff: "DG",
    standingsForm: "Racha",
    seasonLabel: "Temporada",
    recruitmentEyebrow: "TEMPORADA 2026/27",
    recruitmentTitle: "¡Únete a la Temporada 2026-2027!",
    recruitmentSubtitle: "Buscamos nuevos jugadores y jugadoras",
    recruitmentDescription: "Sea cual sea tu nivel, en el Club Handbol Montbui tenemos un lugar para ti. Ven a entrenar con nosotros y vive la pasión del balonmano.",
    trainingTitle: "Horarios de entrenamiento",
    trainingConfirmed: "Horario confirmado",
    trainingSoon: "Horarios disponibles próximamente",
    trainingSchedules: {
      "alevi": ["Miércoles · 17:15–18:30", "Viernes · 17:15–18:30"],
      "cadet-femeni-segona-a": ["Miércoles · 17:15–18:30", "Viernes · 18:15–19:30"],
      "juvenil-femeni-segona-unic": ["Miércoles · 18:15–19:30", "Viernes · 19:15–20:30"],
      "senior-masculi-tercera-b": ["Miércoles · 19:15–20:30", "Viernes · 20:15–21:30"],
      "senior-femeni-primera-a": ["Miércoles · 20:15–21:30", "Viernes · 19:15–20:30"],
    },
    womenTeam: "Equipo femenino",
    newWomen: "Nuevas jugadoras",
    menTeam: "Equipo masculino",
    newMen: "Nuevos jugadores sénior",
    interested: "Me interesa",
    shine: "¡ES TU TURNO DE BRILLAR!",
    features: ["Pasión por el balonmano", "Espíritu de equipo", "Competición y amistad", "Entrenamientos para todos los niveles"],
    interestedQuestion: "¿Te interesa?",
    interestedText: "Habla con nosotros y ven a probar un entrenamiento.",
    family: "NUESTRA FAMILIA",
    teamTitle: "Nuestro Equipo",
    teamSubtitle: "Conoce la pasión que nos mueve",
    teamText: "Somos más que un equipo, somos una familia unida por la pasión del balonmano. Con años de experiencia y dedicación, hemos construido un legado de excelencia deportiva y valores humanos.",
    teamImageAlt: "Jugadores y jugadoras del Club Handbol Montbui en el pabellón",
    values: [
      ["Excelencia", "Buscamos la perfección en cada entrenamiento y partido."],
      ["Trabajo en Equipo", "Unidos somos más fuertes, juntos alcanzamos nuestras metas."],
      ["Pasión", "El amor por el balonmano nos impulsa a dar lo mejor."],
    ],
    live: "EL CLUB EN DIRECTO",
    news: "Actualidad",
    newsSubtitle: "No te pierdas nada en nuestras redes sociales",
    officialChannel: "Canal oficial de YouTube",
    subscribe: "Suscríbete",
    featuredVideo: "Último vídeo",
    videosLoading: "Cargando los últimos vídeos…",
    videosError: "No se han podido cargar los vídeos. Puedes consultarlos en el canal de YouTube.",
    videosRefreshError: "No se han podido actualizar los vídeos. Mostramos la última lista cargada.",
    videosRetry: "Volver a intentar",
    contact: "Contacto",
    follow: "Síguenos",
    contactPerson: "Contacto: Laia",
    rights: "Todos los derechos reservados.",
    webCredit: "Web creada por",
    privacy: "Política de Privacidad",
    legal: "Aviso Legal",
    directions: "Cómo llegar al Club Handbol Montbui",
    directionsText: "Nos encontrarás en la avenida de l’Esport, en el núcleo de Sant Maure de Santa Margarida de Montbui.",
  },
  en: {
    nav: ["Home", "The club", "Calendar", "News", "Sponsorship", "Contact"],
    menu: "Open the main menu",
    breadcrumbHome: "Home",
    clubPageTitle: "Handball club in Santa Margarida de Montbui",
    clubPageIntro: "Club Handbol Montbui provides handball training and competition in Santa Margarida de Montbui, in the Anoia county, near Igualada and Vilanova del Camí. Youth and senior teams take part.",
    verifiedTeams: "Our teams · 2026-2027 season",
    clubLocationTitle: "Local area",
    clubLocationText: "We train in Sant Maure, Santa Margarida de Montbui, and are part of the Anoia sporting community.",
    contactPageTitle: "Contact and location of Club Handbol Montbui",
    contactPageIntro: "Contact the club to ask about joining a team, attending a trial training session, or any questions about training and matches.",
    directContact: "Direct contact",
    postalLocation: "Address",
    howToArrive: "How to get here",
    fromIgualada: "Open directions from Igualada",
    fromVilanova: "Open directions from Vilanova del Camí",
    viewCalendar: "View match calendar",
    heroKicker: "Passion · Team · Victory",
    heroSeason: "2026-2027 season",
    heroDescription: "Join our handball club and experience the excitement of team sport. Training, competition and a great sporting family are waiting for you.",
    localIdentity: "We are a handball club in Santa Margarida de Montbui, in the Anoia county, next to Igualada and Vilanova del Camí.",
    join: "Join the Team",
    players: "Players",
    history: "Years of history",
    victories: "Victories",
    season: "2026/27 SEASON",
    calendarTitle: "Calendar and results",
    calendarSubtitle: "Every scheduled match for all club teams.",
    sourceNotice: "Live iSquad data. The exact day and time are updated when confirmed by the federation.",
    updated: "Updated",
    scheduledMatches: "scheduled matches",
    previous: "Previous matchday",
    next: "Next matchday",
    allTeams: "All teams",
    jornada: "Matchday",
    jornadas: "Matchdays",
    preseasonFallback: "The season has not started yet, so the first available matches are shown.",
    nextFallback: "There is no match this week, so the next matchday with fixtures is shown.",
    currentWeek: "This week’s matches",
    home: "Home",
    away: "Away",
    opponent: "Opponent",
    date: "Date",
    time: "Time",
    venue: "Venue",
    timePending: "Time pending",
    confirmationPending: "The exact day and time are still awaiting confirmation on iSquad.",
    scorePublished: "Score published on iSquad",
    scheduleConfirmed: "Time and venue confirmed on iSquad",
    detailsPending: "Some match details are awaiting confirmation on iSquad.",
    noMatch: "No match on this matchday",
    noMatchDescription: "This team has no scheduled match on this matchday.",
    fullCalendar: "View the full calendar",
    hideCalendar: "Hide the full calendar",
    completeCalendar: "Full calendar",
    completeSubtitle: "The complete season, with a map link for every venue.",
    openMaps: "Open in Google Maps",
    source: "iSquad source",
    results: "Results",
    resultsSubtitle: "Check results for all club teams.",
    noResults: "No results are available yet",
    noResultsDescription: "Results will appear here once the season begins.",
    standingsTitle: "Standings",
    standingsSubtitle: "Official league table updated from iSquad.",
    standingsPosition: "Pos.",
    standingsTeam: "Team",
    standingsPoints: "Pts",
    standingsPlayed: "P",
    standingsWon: "W",
    standingsDrawn: "D",
    standingsLost: "L",
    standingsDiff: "GD",
    standingsForm: "Form",
    seasonLabel: "Season",
    recruitmentEyebrow: "2026/27 SEASON",
    recruitmentTitle: "Join us for the 2026-2027 Season!",
    recruitmentSubtitle: "We are looking for new players",
    recruitmentDescription: "Whatever your level, there is a place for you at Club Handbol Montbui. Come and train with us and experience the passion of handball.",
    trainingTitle: "Training times",
    trainingConfirmed: "Confirmed schedule",
    trainingSoon: "Training times available soon",
    trainingSchedules: {
      "alevi": ["Wednesday · 17:15–18:30", "Friday · 17:15–18:30"],
      "cadet-femeni-segona-a": ["Wednesday · 17:15–18:30", "Friday · 18:15–19:30"],
      "juvenil-femeni-segona-unic": ["Wednesday · 18:15–19:30", "Friday · 19:15–20:30"],
      "senior-masculi-tercera-b": ["Wednesday · 19:15–20:30", "Friday · 20:15–21:30"],
      "senior-femeni-primera-a": ["Wednesday · 20:15–21:30", "Friday · 19:15–20:30"],
    },
    womenTeam: "Women’s team",
    newWomen: "New players",
    menTeam: "Men’s team",
    newMen: "New senior players",
    interested: "I’m interested",
    shine: "IT’S YOUR TIME TO SHINE!",
    features: ["Passion for handball", "Team spirit", "Competition and friendship", "Training for every level"],
    interestedQuestion: "Interested?",
    interestedText: "Talk to us and come along for a trial training session.",
    family: "OUR HANDBALL FAMILY",
    teamTitle: "Our Team",
    teamSubtitle: "Meet the passion that drives us",
    teamText: "We are more than a team: we are a family brought together by a passion for handball. Years of experience and dedication have helped us build a legacy of sporting excellence and strong human values.",
    teamImageAlt: "Club Handbol Montbui players at the sports hall",
    values: [
      ["Excellence", "We strive for excellence in every training session and match."],
      ["Teamwork", "We are stronger together and reach our goals as one team."],
      ["Passion", "Our love of handball drives us to give our best."],
    ],
    live: "THE CLUB LIVE",
    news: "News",
    newsSubtitle: "Keep up with everything happening on our social channels",
    officialChannel: "Official YouTube channel",
    subscribe: "Subscribe",
    featuredVideo: "Latest video",
    videosLoading: "Loading the latest videos…",
    videosError: "Unable to load videos. You can watch them on the YouTube channel.",
    videosRefreshError: "Unable to refresh videos. Showing the last loaded list.",
    videosRetry: "Try again",
    contact: "Contact",
    follow: "Follow us",
    contactPerson: "Contact: Laia",
    rights: "All rights reserved.",
    webCredit: "Web created by",
    privacy: "Privacy Policy",
    legal: "Legal Notice",
    directions: "How to reach Club Handbol Montbui",
    directionsText: "You will find us on Avinguda de l’Esport, in Sant Maure, Santa Margarida de Montbui.",
  },
};

// Temporary product decision: scores already appear in the calendar cards, so
// keep the standalone results section available in code but hidden for review.
const SHOW_RESULTS_SECTION = false;

const teamMeta = {
  "cadet-femeni-segona-a": {
    tone: "violet",
    labels: { ca: "Cadet femení", es: "Cadete femenino", en: "Girls’ cadet" },
    competition: {
      ca: "Segona Catalana Cadet Femenina · Grup A",
      es: "Segunda Catalana Cadete Femenina · Grupo A",
      en: "Catalan Cadet Girls’ Second Division · Group A",
    },
  },
  "juvenil-femeni-segona-unic": {
    tone: "coral",
    labels: { ca: "Juvenil femení", es: "Juvenil femenino", en: "Women’s youth" },
    competition: {
      ca: "Segona Catalana Juvenil Femenina · Grup Únic",
      es: "Segunda Catalana Juvenil Femenina · Grupo Único",
      en: "Catalan Youth Women’s Second Division · Single Group",
    },
  },
  "senior-femeni-primera-a": {
    tone: "pink",
    labels: { ca: "Sènior femení", es: "Sénior femenino", en: "Women’s senior" },
    competition: {
      ca: "Primera Catalana Sènior Femenina · Grup A",
      es: "Primera Catalana Sénior Femenina · Grupo A",
      en: "Catalan Senior Women’s First Division · Group A",
    },
  },
  "senior-masculi-tercera-b": {
    tone: "blue",
    labels: { ca: "Sènior masculí", es: "Sénior masculino", en: "Men’s senior" },
    competition: {
      ca: "Tercera Catalana Sènior Masculina · Grup B",
      es: "Tercera Catalana Sénior Masculina · Grupo B",
      en: "Catalan Senior Men’s Third Division · Group B",
    },
  },
};

const teamIds = Object.keys(teamMeta);
const trainingTeamMeta = {
  alevi: {
    tone: "aqua",
    labels: { ca: "Aleví", es: "Alevín", en: "U12" },
  },
  ...teamMeta,
};
const trainingTeamIds = [
  "alevi",
  "cadet-femeni-segona-a",
  "juvenil-femeni-segona-unic",
  "senior-femeni-primera-a",
  "senior-masculi-tercera-b",
];
const teamIndex = Object.fromEntries(teamIds.map((teamId, index) => [teamId, index]));

function asDate(value) {
  return new Date(`${value}T12:00:00`);
}

function toIsoDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function weekStartFor(value) {
  const date = asDate(value);
  const day = date.getDay() || 7;
  date.setDate(date.getDate() - day + 1);
  return toIsoDate(date);
}

const matches = [...scheduleData.matches].sort((a, b) => {
  return a.date.localeCompare(b.date)
    || a.round.number - b.round.number
    || teamIndex[a.configuredTeam.id] - teamIndex[b.configuredTeam.id];
});

const periods = [...matches.reduce((groups, match) => {
  const key = weekStartFor(match.date);
  const group = groups.get(key) ?? [];
  group.push(match);
  groups.set(key, group);
  return groups;
}, new Map()).entries()].map(([weekStart, groupMatches]) => {
  const weekEnd = asDate(weekStart);
  weekEnd.setDate(weekEnd.getDate() + 6);
  return {
    weekStart,
    weekEnd: toIsoDate(weekEnd),
    matches: groupMatches,
    rounds: [...new Set(groupMatches.map((match) => match.round.number))].sort((a, b) => a - b),
    dates: [...new Set(groupMatches.map((match) => match.date))].sort(),
  };
});

function getInitialPeriod() {
  const today = new Date();
  const todayIso = toIsoDate(today);
  const currentIndex = periods.findIndex((period) => period.weekStart <= todayIso && period.weekEnd >= todayIso);

  if (currentIndex >= 0) {
    return { index: currentIndex, mode: "current" };
  }

  if (todayIso < periods[0].weekStart) {
    return { index: 0, mode: "preseason" };
  }

  const nextIndex = periods.findIndex((period) => period.weekStart > todayIso);
  if (nextIndex >= 0) {
    return { index: nextIndex, mode: "next" };
  }

  return { index: periods.length - 1, mode: "finished" };
}

const initialPeriod = getInitialPeriod();

function formatDate(value, language, options = {}) {
  return new Intl.DateTimeFormat(locales[language], {
    day: "numeric",
    month: "long",
    year: "numeric",
    ...options,
  }).format(asDate(value));
}

function formatPeriodDates(period, language) {
  if (period.dates.length === 1) {
    return formatDate(period.dates[0], language);
  }
  const first = formatDate(period.dates[0], language, { day: "numeric", month: "short", year: undefined });
  const last = formatDate(period.dates.at(-1), language, { day: "numeric", month: "short", year: undefined });
  return `${first} – ${last} ${asDate(period.dates.at(-1)).getFullYear()}`;
}

function formatRoundLabel(period, language) {
  const dictionary = copy[language];
  if (period.rounds.length === 1) {
    return `${dictionary.jornada} ${period.rounds[0]}`;
  }
  return `${dictionary.jornadas} ${period.rounds.join(" · ")}`;
}

function Header({ language, pageView }) {
  const t = copy[language];
  const route = languageRoutes[language];
  const sponsorshipPath = language === "ca" ? "/patrocinadors.html" : language === "es" ? "/patrocinadores.html" : "/sponsors.html";
  return (
    <header className="site-header">
      <a className="brand" href={route.homePath} aria-label="Club Handbol Montbui">
        <img src="/assets/logo.png" alt="" width="200" height="199" />
        <span>Club Handbol <strong>Montbui</strong></span>
      </a>

      <nav className="main-nav" aria-label={t.nav[0]}>
        <a className={pageView === "home" ? "active" : ""} href={route.homePath}>{t.nav[0]}</a>
        <a className={pageView === "club" ? "active" : ""} href={route.clubPath}>{t.nav[1]}</a>
        <a className={pageView === "calendar" ? "active" : ""} href={route.calendarPath}>{t.nav[2]}</a>
        <a href={`${route.homePath}#social-hub`}>{t.nav[3]}</a>
        <a href={sponsorshipPath}>{t.nav[4]}</a>
        <a className={pageView === "contact" ? "active" : ""} href={route.contactPath}>{t.nav[5]}</a>
      </nav>

      <details className="mobile-nav">
        <summary aria-label={t.menu} title={t.menu}><List size={23} aria-hidden="true" /></summary>
        <nav aria-label={t.menu}>
          <a className={pageView === "home" ? "active" : ""} href={route.homePath}>{t.nav[0]}</a>
          <a className={pageView === "club" ? "active" : ""} href={route.clubPath}>{t.nav[1]}</a>
          <a className={pageView === "calendar" ? "active" : ""} href={route.calendarPath}>{t.nav[2]}</a>
          <a href={`${route.homePath}#social-hub`}>{t.nav[3]}</a>
          <a href={sponsorshipPath}>{t.nav[4]}</a>
          <a className={pageView === "contact" ? "active" : ""} href={route.contactPath}>{t.nav[5]}</a>
        </nav>
      </details>

      <nav className="languages" aria-label="Language">
        {["es", "ca", "en"].map((code) => (
          <a
            key={code}
            className={language === code ? "active" : ""}
            href={languageRoutes[code][`${pageView}Path`] || languageRoutes[code].homePath}
            hrefLang={languageRoutes[code].locale}
            lang={code}
            aria-current={language === code ? "page" : undefined}
          >
            {code.toUpperCase()}
          </a>
        ))}
      </nav>
    </header>
  );
}

function TeamFilter({ selected, onSelect, language }) {
  const t = copy[language];
  return (
    <div className="team-filters" aria-label={t.allTeams}>
      <button
        className={selected === "all" ? "selected all-teams" : "all-teams"}
        type="button"
        onClick={() => onSelect("all")}
        aria-pressed={selected === "all"}
      >
        <UsersThree size={21} weight="bold" />
        {t.allTeams}
      </button>
      {teamIds.map((teamId) => {
        const team = teamMeta[teamId];
        return (
          <button
            className={`${team.tone} ${selected === teamId ? "selected" : ""}`}
            type="button"
            key={teamId}
            onClick={() => onSelect(teamId)}
            aria-pressed={selected === teamId}
          >
            <TShirt size={20} weight="fill" />
            {team.labels[language]}
          </button>
        );
      })}
    </div>
  );
}

function MatchCard({ teamId, match, language }) {
  const t = copy[language];
  const team = teamMeta[teamId];

  if (!match) {
    return (
      <article className={`match-card compact no-match ${team.tone}`}>
        <div className="match-card-body">
          <div className="card-compact-top">
            <span className={`card-team-pill ${team.tone}`}>
              <TShirt size={14} weight="fill" />
              {team.labels[language]}
            </span>
          </div>
          <div className="empty-match compact-empty">
            <CalendarBlank size={16} aria-hidden="true" />
            <span>{t.noMatch}</span>
          </div>
        </div>
      </article>
    );
  }

  const isHome = match.configuredTeam.isHome;
  const hasScore = Number.isInteger(match.score?.home) && Number.isInteger(match.score?.away);

  return (
    <article className={`match-card compact ${team.tone}`}>
      <div className="match-card-body">
        <div className="card-compact-top">
          <div className="card-compact-identity">
            <span className={`card-team-pill ${team.tone}`}>
              <TShirt size={14} weight="fill" />
              {team.labels[language]}
            </span>
            <span className="card-round-tag" title={team.competition[language]}>
              J{match.round.number}
            </span>
          </div>
          <span className={`side-badge ${isHome ? "home" : "away"}`}>
            {isHome ? <HouseLine size={13} weight="bold" /> : <ArrowRight size={13} weight="bold" />}
            {isHome ? t.home : t.away}
          </span>
        </div>

        <div
          className={`card-matchup ${hasScore ? "has-score" : ""}`}
          aria-label={hasScore ? `${match.home.name} ${match.score.home}, ${match.away.name} ${match.score.away}` : `${match.home.name} vs ${match.away.name}`}
        >
          <span className={isHome ? "club-name" : ""}>{match.home.name}</span>
          {hasScore
            ? <strong className="score-pill">{match.score.home} – {match.score.away}</strong>
            : <span className="vs-pill">vs</span>}
          <span className={!isHome ? "club-name" : ""}>{match.away.name}</span>
        </div>

        <div className="card-compact-meta">
          <span className="meta-chip">
            <CalendarBlank size={14} />
            {formatDate(match.date, language, { day: "numeric", month: "short", year: undefined })}
          </span>
          <span className={`meta-chip ${match.time ? "" : "pending"}`}>
            <Clock size={14} />
            {match.time ?? t.timePending}
          </span>
          <a className="meta-venue" href={match.venue.mapsUrl} target="_blank" rel="noreferrer" title={t.openMaps}>
            <MapPin size={14} weight="fill" />
            <span>{match.venue.name}</span>
          </a>
          <a
            className="meta-source"
            href={match.source.pageUrl}
            target="_blank"
            rel="noreferrer"
            title={hasScore ? t.scorePublished : match.readyForPublication ? t.scheduleConfirmed : t.detailsPending}
            aria-label={t.source}
          >
            iSquad
            <ArrowSquareOut size={12} />
          </a>
        </div>
      </div>
    </article>
  );
}

function CompleteCalendar({ selectedTeam, language }) {
  const t = copy[language];
  const visibleMatches = selectedTeam === "all"
    ? matches
    : matches.filter((match) => match.configuredTeam.id === selectedTeam);

  return (
    <section className="calendar-expanded" id="calendari-complet" aria-label={t.completeCalendar}>
      <div className="complete-calendar-heading">
        <div className="section-title">
          <div className="section-icon"><CalendarDots size={26} weight="duotone" /></div>
          <div>
            <p className="eyebrow">{t.season}</p>
            <h2>{t.completeCalendar}</h2>
            <p>{t.completeSubtitle}</p>
          </div>
        </div>
        <strong>{visibleMatches.length} {t.scheduledMatches}</strong>
      </div>

      <div className="calendar-list">
        {visibleMatches.map((match) => {
          const team = teamMeta[match.configuredTeam.id];
          return (
            <article className="calendar-row" key={`${match.configuredTeam.id}-${match.key}`}>
              <div className={`calendar-team-dot ${team.tone}`} aria-hidden="true" />
              <div className="calendar-date">
                <strong>{t.jornada} {match.round.number}</strong>
                <span>{formatDate(match.date, language, { month: "short" })}</span>
              </div>
              <div className="calendar-team">
                <strong>{team.labels[language]}</strong>
                <span>{match.configuredTeam.isHome ? t.home : t.away} · {match.opponent.name}</span>
              </div>
              <div className="calendar-row-venue">
                <a href={match.venue.mapsUrl} target="_blank" rel="noreferrer" title={t.openMaps}>
                  <MapPin size={17} weight="fill" />
                  <span>{match.venue.name}</span>
                  <ArrowSquareOut size={14} />
                </a>
              </div>
              <div className="calendar-status">
                {match.score ? (
                  <strong title={`${match.home.name} – ${match.away.name}: ${t.scorePublished}`}>
                    <span className="sr-only">{match.home.name} </span>{match.score.home} – {match.score.away}<span className="sr-only"> {match.away.name}</span>
                  </strong>
                ) : <><Clock size={17} />{match.time ?? t.timePending}</>}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

const formLetterByLang = {
  ca: { G: "G", E: "E", P: "P" },
  es: { G: "G", E: "E", P: "P" },
  en: { G: "W", E: "D", P: "L" },
};

function StandingsSection({ selectedTeam, language }) {
  const t = copy[language];
  const standingsList = useMemo(
    () => [...(scheduleData.standings ?? [])].sort((a, b) => (teamIndex[a.teamId] ?? 99) - (teamIndex[b.teamId] ?? 99)),
    [],
  );
  const [activeTeam, setActiveTeam] = useState(standingsList[0]?.teamId ?? teamIds[0]);

  useEffect(() => {
    if (selectedTeam !== "all" && standingsList.some((g) => g.teamId === selectedTeam)) {
      setActiveTeam(selectedTeam);
    }
  }, [selectedTeam]);

  if (standingsList.length === 0) return null;

  const currentGroup = standingsList.find((g) => g.teamId === activeTeam) ?? standingsList[0];
  const team = teamMeta[currentGroup.teamId];
  const clubRow = currentGroup.rows.find((row) => row.isClub);

  return (
    <section className="standings-section" id="classificacio" aria-labelledby="standings-title">
      <div className="standings-header">
        <div className="section-title">
          <div className="section-icon"><Medal size={24} weight="duotone" /></div>
          <div>
            <h2 id="standings-title">{t.standingsTitle}</h2>
            <p>{t.standingsSubtitle}</p>
          </div>
        </div>

        {clubRow && (
          <div className={`standings-club-pill ${team.tone}`}>
            <strong>#{clubRow.position}</strong>
            <span>{clubRow.points} {t.standingsPoints} · {clubRow.played} {t.standingsPlayed}</span>
          </div>
        )}
      </div>

      <div className="standings-tabs" role="tablist" aria-label={t.standingsTitle}>
        {standingsList.map((group) => {
          const meta = teamMeta[group.teamId];
          const isActive = group.teamId === currentGroup.teamId;
          return (
            <button
              key={group.teamId}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`standings-tab ${meta.tone} ${isActive ? "active" : ""}`}
              onClick={() => setActiveTeam(group.teamId)}
            >
              <TShirt size={16} weight="fill" />
              {meta.labels[language]}
            </button>
          );
        })}
      </div>

      <div className="standings-competition-bar">
        <span>{team.competition[language]}</span>
        <a href={currentGroup.sourceUrl} target="_blank" rel="noreferrer">
          {t.source}
          <ArrowSquareOut size={13} />
        </a>
      </div>

      <div className="standings-table-wrap">
        <table className="standings-table">
          <thead>
            <tr>
              <th scope="col" className="col-pos">{t.standingsPosition}</th>
              <th scope="col" className="col-team">{t.standingsTeam}</th>
              <th scope="col" className="col-pts">{t.standingsPoints}</th>
              <th scope="col">{t.standingsPlayed}</th>
              <th scope="col">{t.standingsWon}</th>
              <th scope="col">{t.standingsDrawn}</th>
              <th scope="col">{t.standingsLost}</th>
              <th scope="col">{t.standingsDiff}</th>
              <th scope="col" className="col-form">{t.standingsForm}</th>
            </tr>
          </thead>
          <tbody>
            {currentGroup.rows.map((row) => (
              <tr key={row.teamId} className={row.isClub ? `club-row ${team.tone}` : ""}>
                <td className="col-pos"><span>{row.position}</span></td>
                <td className="col-team"><strong>{row.teamName}</strong></td>
                <td className="col-pts"><strong>{row.points}</strong></td>
                <td>{row.played}</td>
                <td>{row.won}</td>
                <td>{row.drawn}</td>
                <td>{row.lost}</td>
                <td className={row.goalDiff > 0 ? "diff-pos" : row.goalDiff < 0 ? "diff-neg" : ""}>
                  {row.goalDiff > 0 ? `+${row.goalDiff}` : row.goalDiff}
                </td>
                <td className="col-form">
                  <div className="form-dots" aria-label={row.form.map((res) => formLetterByLang[language][res] ?? res).join(" ")}>
                    {row.form.map((res, idx) => (
                      <span key={idx} className={`form-dot ${res === "G" ? "win" : res === "E" ? "draw" : "loss"}`}>
                        {formLetterByLang[language][res] ?? res}
                      </span>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function ResultsSection({ language }) {
  const t = copy[language];
  const published = matches.filter(match => match.score).sort((a, b) => b.date.localeCompare(a.date));
  return (
    <section className={`results-section ${published.length ? "has-results" : ""}`} aria-labelledby="results-title">
      <div className="section-title">
        <div className="section-icon"><Trophy size={26} weight="duotone" /></div>
        <div>
          <h2 id="results-title">{t.results}</h2>
          <p>{t.resultsSubtitle}</p>
        </div>
      </div>

      {published.length > 0 ? (
        <div className="published-results">
          {published.map(match => <MatchCard key={`${match.configuredTeam.id}-${match.key}`} teamId={match.configuredTeam.id} match={match} language={language} />)}
        </div>
      ) : <div className="results-empty">
        <div className="empty-icon"><CalendarBlank size={38} weight="duotone" /></div>
        <div>
          <h3>{t.noResults}</h3>
          <p>{t.noResultsDescription}</p>
        </div>
      </div>}

      <label className="season-select">
        <span>{t.seasonLabel}</span>
        <select defaultValue="2026/27" aria-label={t.seasonLabel}><option>2026/27</option></select>
      </label>
    </section>
  );
}

function TrainingSchedule({ language, title }) {
  const t = copy[language];
  return (
      <section className="training-schedule" aria-labelledby="training-schedule-title">
        <div className="training-schedule-heading">
          <span><Clock size={21} weight="duotone" /></span>
          <h3 id="training-schedule-title">{title ?? t.trainingTitle}</h3>
        </div>

        <div className="training-schedule-grid">
          {trainingTeamIds.map((teamId) => {
            const team = trainingTeamMeta[teamId];
            const trainingTimes = t.trainingSchedules[teamId];
            const hasConfirmedSchedule = trainingTimes?.length > 0;
            return (
              <article className={`training-team-card ${team.tone} ${hasConfirmedSchedule ? "confirmed" : "pending"}`} key={teamId}>
                <div className="training-team-heading">
                  <span className={`training-team-shirt ${team.tone}`}><TShirt size={25} weight="fill" /></span>
                  <div>
                    <h4>{team.labels[language]}</h4>
                    {hasConfirmedSchedule && <small>{t.trainingConfirmed}</small>}
                  </div>
                </div>
                <div className="training-team-category">{teamMeta[teamId]?.competition[language] ?? {ca: "Aleví · Sense competició federada", es: "Alevín · Sin competición federada", en: "Under-12 · No federation competition"}[language]}</div>
                {hasConfirmedSchedule ? (
                  <ul>
                    {trainingTimes.map((time) => <li key={time}><Clock size={15} />{time}</li>)}
                  </ul>
                ) : (
                  <p><Info size={16} weight="fill" />{t.trainingSoon}</p>
                )}
              </article>
            );
          })}
        </div>
      </section>
  );
}

function RecruitmentSection({ language, showTraining = true }) {
  const t = copy[language];
  const whatsappUrl = `https://wa.me/${club.phoneE164.replace("+", "")}`;
  const featureIcons = [Heart, UsersThree, Trophy, Target];
  return (
    <section className="recruitment-section" id="nueva-temporada" aria-labelledby="recruitment-title">
      <div className="content-heading">
        <p className="eyebrow">{t.recruitmentEyebrow}</p>
        <h2 id="recruitment-title">{t.recruitmentTitle}</h2>
        <p className="content-subtitle">{t.recruitmentSubtitle}</p>
        <p className="content-description">{t.recruitmentDescription}</p>
      </div>
      {showTraining && <TrainingSchedule language={language} />}

      <div className="recruitment-grid">
        <article className="recruit-card female">
          <div className="recruit-card-copy">
            <span>{t.womenTeam}</span>
            <h3>{t.newWomen}</h3>
            <a href={whatsappUrl} target="_blank" rel="noreferrer"><WhatsappLogo size={20} weight="fill" />{t.interested}</a>
          </div>
          <img src="/assets/f1-face-fixed.webp" alt="" width="1254" height="1254" loading="lazy" />
        </article>

        <article className="recruit-card male">
          <div className="recruit-card-copy">
            <span>{t.menTeam}</span>
            <h3>{t.newMen}</h3>
            <a href={whatsappUrl} target="_blank" rel="noreferrer"><WhatsappLogo size={20} weight="fill" />{t.interested}</a>
          </div>
          <img src="/assets/m1.webp" alt="" width="1254" height="1254" loading="lazy" />
        </article>
      </div>

      <div className="recruit-features">
        <h3><Sparkle size={22} weight="fill" />{t.shine}</h3>
        <div>
          {t.features.map((feature, index) => {
            const Icon = featureIcons[index];
            return <span key={feature}><Icon size={20} weight="fill" />{feature}</span>;
          })}
        </div>
      </div>

      <div className="recruitment-cta-strip">
        <div><strong>{t.interestedQuestion}</strong><span>{t.interestedText}</span></div>
        <div>
          <a className="whatsapp-action" href={whatsappUrl} target="_blank" rel="noreferrer"><WhatsappLogo size={20} weight="fill" />WhatsApp</a>
          <a className="email-action" href={`mailto:${club.email}`}><EnvelopeSimple size={20} weight="bold" />Email</a>
        </div>
      </div>
    </section>
  );
}

function TeamSection({ language }) {
  const t = copy[language];
  const icons = [Medal, ShieldCheck, Heart];
  return (
    <section className="team-section" id="team" aria-labelledby="team-title">
      <div className="section-shell">
        <div className="content-heading compact">
          <p className="eyebrow">{t.family}</p>
          <h2 id="team-title">{t.teamTitle}</h2>
          <p className="content-subtitle">{t.teamSubtitle}</p>
        </div>

        <div className="team-layout">
          <img src="/assets/equipos-25-26.webp" alt={t.teamImageAlt} width="1920" height="1280" loading="lazy" />
          <div className="team-copy">
            <p>{t.localIdentity}</p>
            <p>{t.teamText}</p>
            <div className="club-values">
              {t.values.map(([title, text], index) => {
                const Icon = icons[index];
                return (
                  <article key={title}>
                    <span><Icon size={24} weight="duotone" /></span>
                    <div><h3>{title}</h3><p>{text}</p></div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SocialHubSection({ language }) {
  const t = copy[language];
  const { videos, status, retry } = useYouTubeVideos();
  const [mainVideo, ...otherVideos] = videos;
  const videoDate = (date) => new Intl.DateTimeFormat(locales[language], {
    day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Madrid",
  }).format(new Date(date));
  return (
    <section className="social-hub-section" id="social-hub" aria-labelledby="social-title">
      <div className="section-shell">
        <div className="content-heading compact">
          <p className="eyebrow">{t.live}</p>
          <h2 id="social-title">{t.news}</h2>
          <p className="content-subtitle">{t.newsSubtitle}</p>
        </div>

        <div className="youtube-heading">
          <div>
            <span><YoutubeLogo size={25} weight="fill" /></span>
            <div><strong>Club Handbol Montbui</strong><small>{t.officialChannel}</small></div>
          </div>
          <a href="https://www.youtube.com/@clubhandbolmontbui" target="_blank" rel="noreferrer">{t.subscribe}<ArrowSquareOut size={17} weight="bold" /></a>
        </div>

        {(status === "error" || (status === "loading" && !mainVideo)) && <div className="youtube-status">
          <p role="status">{status === "loading" ? t.videosLoading : mainVideo ? t.videosRefreshError : t.videosError}</p>
          {status === "error" && <button type="button" onClick={retry}>{t.videosRetry}</button>}
        </div>}

        {mainVideo && <div className="video-grid">
          <article className="featured-video">
            <div className="video-frame">
              <iframe
                src={`https://www.youtube.com/embed/${mainVideo.id}`}
                title={mainVideo.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <div><span>{t.featuredVideo}</span><h3>{mainVideo.title}</h3><p><time dateTime={mainVideo.publishedAt}>{videoDate(mainVideo.publishedAt)}</time></p></div>
          </article>

          <div className="video-list">
            {otherVideos.map((video) => (
              <a key={video.id} href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noreferrer">
                <span className="video-thumbnail">
                  <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" width="480" height="360" loading="lazy" />
                  <Play size={19} weight="fill" aria-hidden="true" />
                </span>
                <span><strong>{video.title}</strong><small><time dateTime={video.publishedAt}>{videoDate(video.publishedAt)}</time></small></span>
                <ArrowSquareOut size={17} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>}
      </div>
    </section>
  );
}

function Breadcrumbs({ language, current }) {
  const t = copy[language];
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        <li><a href={languageRoutes[language].homePath}><HouseLine size={16} aria-hidden="true" />{t.breadcrumbHome}</a></li>
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}

function ClubPage({ language }) {
  const t = copy[language];
  const route = languageRoutes[language];
  return (
    <div id="club-main" className="interior-page">
      <Breadcrumbs language={language} current={t.nav[1]} />
      <section className="interior-hero" aria-labelledby="club-page-title">
        <p className="content-eyebrow">{club.shortName} · {club.county}</p>
        <h1 id="club-page-title">{t.clubPageTitle}</h1>
        <p>{t.clubPageIntro}</p>
        <TrainingSchedule language={language} title={t.verifiedTeams} />
            <a className="text-link" href={route.calendarPath}>{t.viewCalendar}<ArrowSquareOut size={16} aria-hidden="true" /></a>
        <div className="entity-summary-grid club-location-summary">
          <article>
            <h2>{t.clubLocationTitle}</h2>
            <p>{t.clubLocationText}</p>
            <address>{club.address.streetAddress}, {club.address.addressDistrict}<br />{club.address.postalCode} {club.address.addressLocality}, {club.address.addressRegion}</address>
            <a className="text-link" href={route.contactPath}>{t.contact}<ArrowSquareOut size={16} aria-hidden="true" /></a>
          </article>
        </div>
      </section>
      <TeamSection language={language} />
      <RecruitmentSection language={language} showTraining={false} />
    </div>
  );
}

function ContactPage({ language }) {
  const t = copy[language];
  const route = languageRoutes[language];
  const mapsDestination = "41.5719504,1.6030128";
  return (
    <div id="contact-main" className="interior-page">
      <Breadcrumbs language={language} current={t.nav[5]} />
      <section className="interior-hero contact-page" aria-labelledby="contact-page-title">
        <p className="content-eyebrow">{club.shortName} · {club.county}</p>
        <h1 id="contact-page-title">{t.contactPageTitle}</h1>
        <p>{t.contactPageIntro}</p>
        <div className="contact-grid">
          <article className="contact-card">
            <MapPin size={28} weight="duotone" aria-hidden="true" />
            <h2>{t.postalLocation}</h2>
            <address>{club.address.streetAddress}<br />{club.address.addressDistrict}<br />{club.address.postalCode} {club.address.addressLocality}<br />{club.county}, {club.address.addressRegion}</address>
            <a className="text-link" href={`https://www.google.com/maps/?q=${mapsDestination}`} target="_blank" rel="noreferrer">Google Maps<ArrowSquareOut size={16} aria-hidden="true" /></a>
          </article>
          <article className="contact-card">
            <EnvelopeSimple size={28} weight="duotone" aria-hidden="true" />
            <h2>{t.directContact}</h2>
            <a href={`mailto:${club.email}`}>{club.email}</a>
            <a href={`tel:${club.phoneE164}`}>{club.phoneDisplay}</a>
            <a className="text-link" href={`https://wa.me/${club.phoneE164.replace("+", "")}`} target="_blank" rel="noreferrer">WhatsApp<ArrowSquareOut size={16} aria-hidden="true" /></a>
          </article>
          <article className="contact-card">
            <HouseLine size={28} weight="duotone" aria-hidden="true" />
            <h2>{t.howToArrive}</h2>
            <p>{t.directionsText}</p>
            <a className="text-link" href={`https://www.google.com/maps/?q=${mapsDestination}`} target="_blank" rel="noreferrer">{t.openMaps}<ArrowSquareOut size={16} aria-hidden="true" /></a>
          </article>
        </div>
        <a className="home-cta" href={route.calendarPath}><CalendarBlank size={20} weight="bold" />{t.viewCalendar}</a>
      </section>
    </div>
  );
}

function Footer({ language }) {
  const t = copy[language];
  const suffix = language === "es" ? "" : `_${language}`;
  return (
    <footer className="site-footer" id="contacte">
      <div className="footer-grid">
        <a className="footer-brand" href={languageRoutes[language].homePath}><img src="/assets/logo.png" alt="" width="200" height="199" /><span>Club Handbol Montbui</span></a>
        <div>
          <h2><a href={languageRoutes[language].contactPath}>{t.contact}</a></h2>
          <p><MapPin size={18} weight="fill" /> {club.address.streetAddress}<br />{club.address.postalCode} {club.address.addressLocality}</p>
          <p>{t.contactPerson} · <a href={`tel:${club.phoneE164}`}>{club.phoneDisplay}</a></p>
          <a href={`mailto:${club.email}`}>{club.email}</a>
          <a className="footer-directions" href="https://www.google.com/maps/?q=41.5719504,1.6030128" target="_blank" rel="noreferrer">
            {t.openMaps}
            <ArrowSquareOut size={14} />
          </a>
        </div>
        <div>
          <h2>{t.follow}</h2>
          <div className="social-links">
            <a href={club.socialProfiles[0]} aria-label="Instagram"><InstagramLogo size={22} /></a>
            <a href={club.socialProfiles[1]} aria-label="YouTube"><YoutubeLogo size={22} /></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span className="footer-copyright">
          © 2026 Club Handbol Montbui. {t.rights}
          <span className="footer-credit">
            {t.webCredit}{" "}
            <a href="https://uberleap.com" target="_blank" rel="noreferrer">uberleap.com</a>
          </span>
        </span>
        <div>
          <a href={`https://chmontbui.es/privacy${suffix}.html`}>{t.privacy}</a>
          <a href={`https://chmontbui.es/legal${suffix}.html`}>{t.legal}</a>
        </div>
      </div>
    </footer>
  );
}

function getPageView() {
  if (typeof window === "undefined") return "home";
  const declaredPage = document.body.dataset.page;
  if (["calendar", "club", "contact"].includes(declaredPage)) return declaredPage;
  return ["#calendari", "#calendari-main"].includes(window.location.hash) ? "calendar" : "home";
}

function getInitialLanguage() {
  if (typeof document === "undefined") return "ca";
  const language = document.documentElement.lang.split("-")[0];
  return Object.hasOwn(languageRoutes, language) ? language : "ca";
}

export function App() {
  const [language] = useState(getInitialLanguage);
  const [pageView, setPageView] = useState(getPageView);
  const [periodIndex, setPeriodIndex] = useState(initialPeriod.index);
  const [selectedTeam, setSelectedTeam] = useState("all");
  const [showCalendar, setShowCalendar] = useState(false);
  const t = copy[language];
  const currentPeriod = periods[periodIndex];
  const CalendarHeading = pageView === "calendar" ? "h1" : "h2";

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    function syncPageView() {
      setPageView(getPageView());
    }

    window.addEventListener("hashchange", syncPageView);
    return () => window.removeEventListener("hashchange", syncPageView);
  }, []);

  useEffect(() => {
    window.requestAnimationFrame(() => {
      const targetId = pageView === "calendar"
        ? "calendari-main"
        : pageView === "home"
          ? window.location.hash.slice(1) || "home"
          : `${pageView}-main`;
      document.getElementById(targetId)?.scrollIntoView({ block: "start" });
    });
  }, [pageView]);

  const visibleTeamIds = useMemo(
    () => selectedTeam === "all" ? teamIds : [selectedTeam],
    [selectedTeam],
  );

  function changePeriod(direction) {
    setPeriodIndex((current) => {
      const next = current + direction;
      return Math.min(Math.max(next, 0), periods.length - 1);
    });
  }

  function toggleCalendar() {
    setShowCalendar((visible) => !visible);
  }

  useEffect(() => {
    if (!showCalendar) return;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById("calendari-complet")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [showCalendar]);

  const initialNotice = periodIndex === initialPeriod.index
    ? initialPeriod.mode === "preseason"
      ? t.preseasonFallback
      : initialPeriod.mode === "next"
        ? t.nextFallback
        : initialPeriod.mode === "current"
          ? t.currentWeek
          : null
    : null;

  return (
    <div className="app-shell">
      <Header language={language} pageView={pageView} />

      {pageView === "home" && (
        <section id="home" className="home-hero" aria-labelledby="page-title">
          <img src="/assets/grupo.webp" alt="" width="1920" height="1280" fetchPriority="high" />
          <div className="home-hero-overlay" />
          <div className="home-hero-content">
            <h1 id="page-title">Club Handbol Montbui</h1>
            <p className="home-hero-season">{t.heroSeason}</p>
            <p className="home-hero-kicker">{t.heroKicker}</p>
            <p className="home-hero-description">{t.heroDescription}</p>
            <div className="home-hero-actions">
              <a className="home-cta" href="#nueva-temporada"><UsersThree size={18} weight="bold" />{t.join}</a>
              <div className="home-stats" aria-label="Club statistics">
                <div><strong>60+</strong><span>{t.players}</span></div>
                <div><strong>20</strong><span>{t.history}</span></div>
                <div><strong><Trophy size={18} weight="duotone" />100+</strong><span>{t.victories}</span></div>
              </div>
            </div>
          </div>
        </section>
      )}

      <main className={pageView === "home" ? "" : "interior-main"}>
        {["home", "calendar"].includes(pageView) && <div className="calendar-area" id={pageView === "calendar" ? "calendari-main" : "home-calendar"}>
          {pageView === "calendar" && <Breadcrumbs language={language} current={t.nav[2]} />}
          <section className="calendar-intro" aria-labelledby="calendar-title">
            <div>
              <CalendarHeading id="calendar-title">{t.calendarTitle}</CalendarHeading>
              <span>{t.calendarSubtitle}</span>
            </div>
            <div className="calendar-data-summary">
              <div className="calendar-intro-status"><Info size={18} weight="fill" />{t.sourceNotice}</div>
              <small>
                {t.updated}: {formatDate(scheduleData.generatedAt.slice(0, 10), language)} · {scheduleData.summary.matches} {t.scheduledMatches}
              </small>
            </div>
          </section>

          <section className="calendar-hub" aria-label={t.calendarTitle}>
            <div className="week-switcher round-switcher">
              {periodIndex > 0
                ? <button type="button" onClick={() => changePeriod(-1)} aria-label={t.previous}><ArrowLeft size={22} weight="bold" /></button>
                : <span className="round-switcher-placeholder" aria-hidden="true" />}
              <div aria-live="polite">
                <CalendarBlank size={28} weight="duotone" />
                <div>
                  <strong>{formatRoundLabel(currentPeriod, language)}</strong>
                  <span>{formatPeriodDates(currentPeriod, language)}</span>
                </div>
              </div>
              {periodIndex < periods.length - 1
                ? <button type="button" onClick={() => changePeriod(1)} aria-label={t.next}><ArrowRight size={22} weight="bold" /></button>
                : <span className="round-switcher-placeholder" aria-hidden="true" />}
            </div>

            {initialNotice && <div className="calendar-initial-note"><Info size={17} weight="fill" />{initialNotice}</div>}

            <TeamFilter selected={selectedTeam} onSelect={setSelectedTeam} language={language} />

            <div className={`match-grid ${selectedTeam !== "all" ? "single-team" : ""}`}>
              {visibleTeamIds.flatMap((teamId) => {
                const teamMatches = currentPeriod.matches.filter((match) => match.configuredTeam.id === teamId);
                if (teamMatches.length === 0) {
                  return <MatchCard key={`${currentPeriod.weekStart}-${teamId}`} teamId={teamId} language={language} />;
                }
                return teamMatches.map((match) => (
                  <MatchCard key={`${teamId}-${match.key}`} teamId={teamId} match={match} language={language} />
                ));
              })}
            </div>

            <button className="calendar-toggle" type="button" onClick={toggleCalendar} aria-expanded={showCalendar} aria-controls="calendari-complet">
              <CalendarDots size={20} weight="bold" />
              {showCalendar ? t.hideCalendar : `${t.fullCalendar} · ${scheduleData.summary.matches}`}
            </button>
          </section>

          {showCalendar && <CompleteCalendar selectedTeam={selectedTeam} language={language} />}
          {pageView === "home" && <SocialHubSection language={language} />}
          <StandingsSection selectedTeam={selectedTeam} language={language} />
          {SHOW_RESULTS_SECTION && <ResultsSection language={language} />}
          <PersonSimpleThrow className="court-motif" size={420} weight="thin" aria-hidden="true" />
        </div>}

        {pageView === "home" && (
          <>
            <RecruitmentSection language={language} />
            <TeamSection language={language} />
          </>
        )}
        {pageView === "club" && <ClubPage language={language} />}
        {pageView === "contact" && <ContactPage language={language} />}
      </main>

      <Footer language={language} />
    </div>
  );
}
