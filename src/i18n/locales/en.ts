import {
	RESUME_FILES,
	SKILL_TAGS_CORE,
	SKILL_TAGS_EARLIER,
} from "@/i18n/config";
import type { Translations } from "@/i18n/types";

export const en: Translations = {
	nav: {
		about: "About",
		background: "Background",
		skills: "Skills",
		projects: "Projects",
		contact: "Contact",
	},
	hero: {
		greeting: "Hi, I'm",
		name: "Geldo Pina Costa",
		role: "Senior Software Engineer · Point of Sale & Checkout",
		tagline:
			"15 years turning complex problems into simple, reliable products. I build end-to-end web platforms — from polished React frontends to scalable backends — and apply AI to ship smarter, faster solutions. Philosophy: make it simple and right.",
	},
	about: {
		title: "About",
		lead: "I build the omnichannel checkout of a retail group with 440 stores across Brazil: mobile POS, self-checkout and desktop. In a store, slow or broken checkout means a queue, so reliability and speed come first.",
		bio: "Before retail, I built software for banking, government and agribusiness, including a bank-card antifraud platform. I like component libraries, clean architecture and working side by side with designers. These days I also build with AI agents, and my own projects are where I test what they can really do.",
	},
	skills: {
		title: "Skills",
		subtitle: "Every tool I've shipped with — and how long.",
		unit: "yrs",
		currentLabel: "Now",
		coreLabel: "Core stack",
		earlierLabel: "Earlier experience",
		core: SKILL_TAGS_CORE,
		earlier: SKILL_TAGS_EARLIER,
	},
	projects: {
		title: "Projects",
		subtitle: "Things I build for the craft of it.",
		empty: "Featured projects coming soon",
		liveCta: "Live demo",
		sourceCta: "Source",
		inProgress: "In progress",
		descriptions: {
			home: "A household task app with points and rewards. Mobile app in React Native, backend split into services that talk through events, each with its own database.",
			pronunciation:
				"Listening and speaking practice from video lessons. Repeat each line out loud and get a pronunciation score. Teachers create the lessons, students track progress.",
			lucky:
				"Builds sets of 11 lottery games with mathematically guaranteed minimum results, then checks them against every past draw. A daily job keeps the draw history up to date.",
			hub: "A dashboard that tracks all my projects. It reads status from Notion and commits from the GitHub API, then groups the commits into a readable timeline.",
			"xml-formatter":
				"A full-screen XML formatter — prettify, minify and inspect XML with live syntax highlighting, drag-and-drop and shareable compressed URLs. Fully client-side, no backend.",
			"json-formatter":
				"A full-screen JSON formatter — prettify, minify and validate JSON with live syntax highlighting and instant error feedback. Fully client-side, no backend.",
		},
	},
	resume: {
		cta: "Download CV",
		files: RESUME_FILES,
	},
	contact: {
		title: "Get in Touch",
		description:
			"I'm open to new opportunities and collaborations — feel free to reach out through any channel.",
		email: "Email",
		linkedin: "LinkedIn",
		github: "GitHub",
	},
	footer: {
		copyright: "© 2026 Geldo Pina Costa. All rights reserved.",
	},
};
