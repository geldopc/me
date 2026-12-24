import {
	RESUME_FILES,
	SKILL_TAGS_CORE,
	SKILL_TAGS_EARLIER,
} from "@/i18n/config";
import type { Translations } from "@/i18n/types";

export const pt: Translations = {
	nav: {
		about: "Sobre",
		background: "Experiência",
		skills: "Habilidades",
		projects: "Projetos",
		contact: "Contato",
	},
	hero: {
		greeting: "Olá, eu sou",
		name: "Geldo Pina Costa",
		role: "Engenheiro de Software Sênior · PDV e Checkout",
		tagline:
			"15 anos transformando problemas complexos em produtos simples e confiáveis. Construo plataformas web ponta a ponta — de frontends React refinados a backends escaláveis — e aplico IA para entregar soluções mais inteligentes e rápidas. Filosofia: faça simples e certo.",
	},
	about: {
		title: "Sobre",
		lead: "Construo o checkout omnichannel de um grupo de varejo com 440 lojas no Brasil: PDV mobile, self-checkout e desktop. Na loja, checkout lento ou quebrado vira fila, então confiabilidade e velocidade vêm primeiro.",
		bio: "Antes do varejo, fiz software para banco, governo e agronegócio, incluindo uma plataforma antifraude de cartões. Gosto de bibliotecas de componentes, arquitetura limpa e trabalho lado a lado com designers. Hoje também construo com agentes de IA, e é nos meus projetos que testo o que eles fazem de verdade.",
	},
	skills: {
		title: "Habilidades",
		subtitle: "Cada ferramenta com que já entreguei — e há quanto tempo.",
		unit: "anos",
		currentLabel: "Atual",
		coreLabel: "Stack principal",
		earlierLabel: "Experiência anterior",
		core: SKILL_TAGS_CORE,
		earlier: SKILL_TAGS_EARLIER,
	},
	projects: {
		title: "Projetos",
		subtitle: "Coisas que construo pelo prazer de construir.",
		empty: "Projetos em destaque em breve",
		liveCta: "Ver demo",
		sourceCta: "Código",
		inProgress: "Em andamento",
		descriptions: {
			home: "Um app de tarefas de casa com pontos e prêmios. App mobile em React Native e back-end dividido em serviços que conversam por eventos, cada um com seu banco.",
			pronunciation:
				"Treino de listening e speaking a partir de videoaulas. Repita cada frase em voz alta e receba uma nota de pronúncia. Professores criam as aulas, alunos acompanham o progresso.",
			lucky:
				"Monta conjuntos de 11 jogos da Lotofácil com resultado mínimo garantido pela matemática e confere com todos os concursos já realizados. Uma rotina diária mantém o histórico atualizado.",
			hub: "Um painel que acompanha todos os meus projetos. Lê o status no Notion e os commits na API do GitHub, e agrupa os commits em uma linha do tempo fácil de ler.",
			"xml-formatter":
				"Um formatador de XML em tela cheia — identa, minifica e inspeciona XML com realce de sintaxe ao vivo, arrastar-e-soltar e URLs compartilháveis comprimidas. Tudo no cliente, sem backend.",
			"json-formatter":
				"Um formatador de JSON em tela cheia — identa, minifica e valida JSON com realce de sintaxe ao vivo e feedback de erro instantâneo. Tudo no cliente, sem backend.",
		},
	},
	resume: {
		cta: "Baixar CV",
		files: RESUME_FILES,
	},
	contact: {
		title: "Entre em Contato",
		description:
			"Estou aberto a novas oportunidades e colaborações — fique à vontade para falar comigo por qualquer canal.",
		email: "Email",
		linkedin: "LinkedIn",
		github: "GitHub",
	},
	footer: {
		copyright: "© 2026 Geldo Pina Costa. Todos os direitos reservados.",
	},
};
