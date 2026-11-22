// « Comment on joue ? » : le contenu des carrousels d'explication (le jeu en général, puis chaque mode entre amis).
import { DUEL_HP, TEAM_LIVES } from "@hexa/game";
type Mood = "happy" | "think" | "sad" | "wow";

export type Visual = "turn" | "medals" | "continue" | "daily" | "friends" | "levels" | "hp" | "lives" | "stage" | "royale";
export interface Slide { title: string; text: string; visual: Visual; mood?: Mood }
export type Topic = "jeu" | "duel" | "coop" | "plateau";

const LEVELS: Slide = {
  title: "Chacun à son niveau",
  text: "Tout le monde reçoit le même département en même temps. Découverte, Confirmé ou Expert : les points comptent le pourcentage de bonnes réponses, plus un bonus de vitesse. Un Découverte peut battre un Expert !",
  visual: "levels",
};

export function slides(topic: Topic, opts: { elimination?: boolean } = {}): Slide[] {
  switch (topic) {
    case "jeu":
      return [
        { title: "Un département, trois questions", text: "Place-le sur la carte, trouve son numéro et sa préfecture. Au début, Hexa t'aide avec des propositions ; quand tu te sens prêt, passe au clavier.", visual: "turn", mood: "happy" },
        { title: "Gagne ses 3 étoiles", text: "Une étoile par bonne réponse sans aide. Les 3 étoiles donnent la médaille de bronze, l'argent quand tu les retiens dans la durée, l'or avec ses sous-préfectures et ses voisins.", visual: "medals", mood: "wow" },
        { title: "Continuer, et c'est tout", text: "Le bouton Continuer compose ta séance de 2 minutes : d'abord les étoiles qui pâlissent (ce que tu risques d'oublier), puis de nouveaux départements. Touche une région sur la carte pour y aller.", visual: "continue", mood: "happy" },
        { title: "Le Défi du jour", text: "Chaque jour, 10 départements, les mêmes pour tout le monde. Un seul essai, à ton niveau, puis tu compares ton score et tu partages ta grille.", visual: "daily", mood: "think" },
        { title: "Entre amis", text: "Un duel à barres de vie, une partie en équipe pour apprendre à deux, ou une soirée jusqu'à 100 joueurs sur grand écran. Et l'Entraînement pour réviser ce que tu veux, sans chrono.", visual: "friends", mood: "wow" },
      ];
    case "duel":
      return [
        LEVELS,
        { title: "À deux : barres de vie", text: `Chacun commence à ${DUEL_HP} PV. À chaque tour, le moins bon perd la moitié de l'écart de points, et ça tape de plus en plus fort. À 0 PV, c'est fini. À plus de deux, on se classe aux points.`, visual: "hp", mood: "wow" },
      ];
    case "coop":
      return [
        { ...LEVELS, title: "Ensemble contre la carte", text: "Tout le monde reçoit le même département en même temps, chacun à son niveau (Découverte, Confirmé ou Expert). Ce qui compte, c'est la moyenne de l'équipe." },
        { title: `${TEAM_LIVES} vies pour l'équipe`, text: `Un tour coûte une vie si la moyenne de l'équipe passe sous 50 %. S'il vous reste au moins une vie à la fin : 1 étoile à 50 % de moyenne, 2 à 75 %, 3 à 90 %.`, visual: "lives", mood: "happy" },
      ];
    case "plateau":
      return [
        { ...LEVELS, title: "Jusqu'à 100 joueurs", text: "Chacun répond sur son téléphone, à son niveau. Les points comptent le pourcentage de bonnes réponses, plus un bonus de vitesse : un Découverte peut battre un Expert !" },
        { title: "L'écran plateau", text: "Ouvre « Écran plateau » sur une télé, un projecteur ou un stream : il affiche le code du salon, la carte, les réponses et le classement.", visual: "stage", mood: "happy" },
        ...(opts.elimination ? [{ title: "Battle royale", text: "À partir du 3e tour, le dernier quart du classement est éliminé à chaque tour, jusqu'au dernier survivant. Les éliminés suivent la fin en spectateurs.", visual: "royale", mood: "wow" } as Slide] : []),
      ];
  }
}
