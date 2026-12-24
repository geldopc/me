import {
	RESUME_FILES,
	SKILL_TAGS_CORE,
	SKILL_TAGS_EARLIER,
} from "@/i18n/config";
import type { Translations } from "@/i18n/types";

export const fr: Translations = {
	nav: {
		about: "À propos",
		background: "Parcours",
		skills: "Compétences",
		projects: "Projets",
		contact: "Contact",
	},
	hero: {
		greeting: "Bonjour, je suis",
		name: "Geldo Pina Costa",
		role: "Ingénieur Logiciel Senior · Point de vente et Checkout",
		tagline:
			"15 ans à transformer des problèmes complexes en produits simples et fiables. Je conçois des plateformes web de bout en bout — des frontends React soignés aux backends évolutifs — et j'applique l'IA pour livrer des solutions plus intelligentes et plus rapides. Philosophie : faire simple et juste.",
	},
	about: {
		title: "À propos",
		lead: "Je construis le checkout omnicanal d'un groupe de 440 magasins au Brésil : PDV mobile, self-checkout et desktop. En magasin, un checkout lent ou en panne crée une file d'attente : la fiabilité et la vitesse passent d'abord.",
		bio: "Avant le commerce de détail, j'ai développé des logiciels pour la banque, le secteur public et l'agro-industrie, dont une plateforme antifraude pour cartes bancaires. J'aime les bibliothèques de composants, l'architecture propre et le travail côte à côte avec les designers. Aujourd'hui, je construis aussi avec des agents IA, et mes projets me servent à tester ce qu'ils savent vraiment faire.",
	},
	skills: {
		title: "Compétences",
		subtitle:
			"Chaque outil avec lequel j'ai livré — et depuis combien de temps.",
		unit: "ans",
		currentLabel: "Actuel",
		coreLabel: "Stack principale",
		earlierLabel: "Expérience antérieure",
		core: SKILL_TAGS_CORE,
		earlier: SKILL_TAGS_EARLIER,
	},
	projects: {
		title: "Projets",
		subtitle: "Des choses que je construis pour le plaisir du métier.",
		empty: "Projets en vedette bientôt disponibles",
		liveCta: "Démo",
		sourceCta: "Code",
		inProgress: "En cours",
		descriptions: {
			home: "Une application de tâches ménagères avec points et récompenses. App mobile en React Native et backend divisé en services qui communiquent par événements, chacun avec sa base de données.",
			pronunciation:
				"Entraînement à l'écoute et à l'oral à partir de leçons vidéo. Répétez chaque phrase à voix haute et recevez une note de prononciation. Les enseignants créent les leçons, les élèves suivent leurs progrès.",
			lucky:
				"Crée des ensembles de 11 grilles de loterie avec un résultat minimum garanti par les mathématiques, puis les compare à tous les tirages passés. Une tâche quotidienne tient l'historique à jour.",
			hub: "Un tableau de bord qui suit tous mes projets. Il lit les statuts dans Notion et les commits via l'API GitHub, puis regroupe les commits dans une chronologie lisible.",
			"xml-formatter":
				"Un formateur XML plein écran — indenter, minifier et inspecter du XML avec coloration syntaxique en direct, glisser-déposer et URLs partageables compressées. Entièrement côté client, sans backend.",
			"json-formatter":
				"Un formateur JSON plein écran — indenter, minifier et valider du JSON avec coloration syntaxique en direct et retour d'erreur instantané. Entièrement côté client, sans backend.",
		},
	},
	resume: {
		cta: "Télécharger le CV",
		files: RESUME_FILES,
	},
	contact: {
		title: "Me contacter",
		description:
			"Je suis ouvert aux nouvelles opportunités et collaborations — n'hésitez pas à me contacter par n'importe quel canal.",
		email: "E-mail",
		linkedin: "LinkedIn",
		github: "GitHub",
	},
	footer: {
		copyright: "© 2026 Geldo Pina Costa. Tous droits réservés.",
	},
};
