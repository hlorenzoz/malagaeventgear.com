import type { LocaleContentMap } from '../schema.ts';

export default {
	pages: {
		'/': {
			path: '/',
			keyword: 'aluguel de equipamento audiovisual em Málaga',
			status: 'propuesta'
		},
		'/about-us/': {
			path: '/sobre-nos/',
			keyword: 'empresa de aluguel de equipamento audiovisual em Málaga',
			status: 'propuesta'
		},
		'/contact/': {
			path: '/contato/',
			keyword: 'contato aluguel de equipamento audiovisual Málaga',
			status: 'propuesta'
		},
		'/equipment/': {
			path: '/equipamentos/',
			keyword: 'aluguel de equipamento de som e luz Málaga',
			status: 'propuesta'
		},
		'/packages/': {
			path: '/pacotes/',
			keyword: 'pacotes de aluguel de equipamento para eventos Málaga',
			status: 'propuesta'
		},
		'/faq/': {
			path: '/perguntas-frequentes/',
			keyword: 'perguntas frequentes aluguel de equipamento Málaga',
			status: 'propuesta'
		},
		'/meet-the-team/': {
			path: '/nossa-equipe/',
			keyword: 'técnicos de som e luz Málaga',
			status: 'propuesta'
		},
		'/blog/': {
			path: '/blog/',
			keyword: 'blog sobre aluguel de equipamento audiovisual Málaga',
			status: 'propuesta'
		},
		'/blog/categories/': {
			path: '/blog/categorias/',
			keyword: 'categorias do blog Malaga Event Gear',
			status: 'propuesta'
		},
		'/sitemap/': {
			path: '/mapa-do-site/',
			keyword: 'mapa do site Malaga Event Gear',
			status: 'propuesta'
		},
		'/privacy-policy/': {
			path: '/politica-de-privacidade/',
			keyword: 'política de privacidade Malaga Event Gear',
			status: 'propuesta'
		},
		'/terms-of-service/': {
			path: '/termos-de-uso/',
			keyword: 'termos de uso aluguel de equipamento',
			status: 'propuesta'
		},
		'/gdpr/': {
			path: '/gdpr/',
			keyword: 'GDPR conformidade e proteção de dados Malaga Event Gear',
			status: 'propuesta'
		},
		'/cookie-policy/': {
			path: '/politica-de-cookies/',
			keyword: 'política de cookies Malaga Event Gear',
			status: 'propuesta'
		},
		'/thank-you/': { path: '/obrigado/' }
	},
	segments: { category: 'categoria', author: 'autor' },
	packages: {
		eco: {
			slug: 'pacote-eco',
			keyword: 'aluguel de som e luz para festas pequenas Málaga',
			status: 'propuesta'
		},
		wedding: {
			slug: 'pacote-casamento',
			keyword: 'aluguel de equipamento de som para casamento Málaga',
			status: 'propuesta'
		},
		'product-presentation': {
			slug: 'pacote-lancamento-de-produto',
			keyword: 'aluguel de projetor para lançamento de produto Málaga',
			status: 'propuesta'
		},
		'basic-mice': {
			slug: 'pacote-mice-basico',
			keyword: 'equipamento audiovisual para pequenas reuniões corporativas Málaga',
			status: 'propuesta'
		},
		mice: {
			slug: 'pacote-mice',
			keyword: 'equipamento audiovisual para conferências e congressos Málaga',
			status: 'propuesta'
		}
	},
	categories: {
		'audio-visual-rental': {
			slug: 'aluguel-de-equipamento-audiovisual',
			name: 'Aluguel de equipamento audiovisual'
		},
		'corporate-enterprise': { slug: 'empresas-corporativo', name: 'Empresas' },
		events: { slug: 'eventos', name: 'Eventos' },
		gadgets: { slug: 'gadgets', name: 'Gadgets' },
		news: { slug: 'noticias', name: 'Notícias' },
		weddings: { slug: 'casamentos', name: 'Casamentos' }
	},
	posts: {
		'sound-system-rental': {
			slug: 'aluguel-de-sistema-de-som',
			keyword: 'aluguel de sistema de som em Málaga',
			status: 'propuesta'
		},
		'projector-rental': {
			slug: 'aluguel-de-projetor',
			keyword: 'aluguel de projetor em Málaga',
			status: 'propuesta'
		},
		'tv-screen-rental': {
			slug: 'aluguel-de-tela-de-tv',
			keyword: 'aluguel de tela de TV em Málaga',
			status: 'propuesta'
		},
		'av-technician-hire': {
			slug: 'contratar-tecnico-audiovisual',
			keyword: 'contratar um técnico audiovisual em Málaga',
			status: 'propuesta'
		},
		'technical-support-for-events': {
			slug: 'suporte-tecnico-para-eventos',
			keyword: 'suporte técnico para eventos em Málaga',
			status: 'propuesta'
		},
		'stage-monitor-rental': {
			slug: 'aluguel-de-retorno-de-palco',
			keyword: 'aluguel de retorno de palco em Málaga',
			status: 'propuesta'
		},
		'video-switcher-rental': {
			slug: 'aluguel-de-switcher-de-video',
			keyword: 'aluguel de switcher de vídeo em Málaga',
			status: 'propuesta'
		},
		'audio-system-calibration': {
			slug: 'calibracao-do-sistema-de-som',
			keyword: 'calibração do sistema de som em Málaga',
			status: 'propuesta'
		},
		'audio-visual-rental': {
			slug: 'aluguel-de-audiovisual-para-eventos',
			keyword: 'aluguel de audiovisual para eventos em Málaga',
			status: 'propuesta'
		},
		'audio-visual-rental-for-conferences': {
			slug: 'material-audiovisual-conferencia',
			keyword: 'material audiovisual para conferência em Málaga',
			status: 'propuesta'
		},
		'audio-visual-rental-for-corporate-events': {
			slug: 'aluguel-de-audiovisual-para-eventos-corporativos',
			keyword: 'aluguel de audiovisual para eventos corporativos em Málaga',
			status: 'propuesta'
		},
		'audio-visual-rental-for-product-launches': {
			slug: 'audiovisual-necessario-lancamento-produto',
			keyword: 'o que é preciso de audiovisual em um lançamento de produto em Málaga',
			status: 'propuesta'
		},
		'event-technology-service': {
			slug: 'iluminacao-e-palco-para-eventos',
			keyword: 'iluminação e palco para eventos Málaga',
			status: 'propuesta'
		},
		'audio-visual-rental-for-corporate-meetings': {
			slug: 'material-audiovisual-reuniao-corporativa',
			keyword: 'material audiovisual para reunião corporativa em Málaga',
			status: 'propuesta'
		},
		'audio-visual-rental-for-press-conferences': {
			slug: 'material-audiovisual-coletiva-imprensa',
			keyword: 'material audiovisual para coletiva de imprensa em Málaga',
			status: 'propuesta'
		},
		'audio-visual-rental-for-seminars': {
			slug: 'material-audiovisual-seminario',
			keyword: 'material audiovisual para seminário em Málaga',
			status: 'propuesta'
		},
		'audio-visual-rental-for-trade-shows': {
			slug: 'material-audiovisual-feira',
			keyword: 'material audiovisual para feira em Málaga',
			status: 'propuesta'
		},
		'audiovisual-equipment-rental-service': {
			slug: 'locacao-de-equipamentos-audiovisuais',
			keyword: 'locação de equipamentos audiovisuais em Málaga',
			status: 'propuesta'
		},
		'headset-lavalier-microphone-rental': {
			slug: 'aluguel-microfone-lapela-headset',
			keyword: 'aluguel de microfone de lapela e headset em Málaga',
			status: 'propuesta'
		},
		'stage-lighting-rental': {
			slug: 'aluguel-de-iluminacao-de-palco',
			keyword: 'aluguel de iluminação de palco em Málaga',
			status: 'propuesta'
		},
		'stage-uplighting': {
			slug: 'aluguel-de-uplighting',
			keyword: 'aluguel de uplighting em Málaga',
			status: 'propuesta'
		},
		'stage-lighting-for-weddings': {
			slug: 'iluminacao-de-palco-para-casamento',
			keyword: 'iluminação de palco para casamento em Málaga',
			status: 'propuesta'
		},
		'lighting-ideas-for-wedding-rentals': {
			slug: 'ideias-iluminacao-casamento',
			keyword: 'ideias de iluminação para casamento em Málaga',
			status: 'propuesta'
		},
		'smoke-machine-rental': {
			slug: 'aluguel-de-maquina-de-fumaca',
			keyword: 'aluguel de máquina de fumaça em Málaga',
			status: 'propuesta'
		},
		'wedding-rentals': {
			slug: 'locacao-para-casamento',
			keyword: 'locação para casamento em Málaga',
			status: 'propuesta'
		},
		'how-to-choose-wedding-rentals': {
			slug: 'como-escolher-a-locacao-para-casamento',
			keyword: 'como escolher a locação para casamento em Málaga',
			status: 'propuesta'
		},
		'unique-wedding-ceremony-rentals': {
			slug: 'som-para-cerimonia-de-casamento',
			keyword: 'som para cerimônia de casamento em Málaga',
			status: 'propuesta'
		},
		'outdoor-wedding-rental-considerations': {
			slug: 'locacao-casamento-ar-livre',
			keyword: 'locação para casamento ao ar livre em Málaga',
			status: 'propuesta'
		},
		'indoor-wedding-rental-essentials': {
			slug: 'locacao-casamento-ambiente-interno',
			keyword: 'locação para casamento em ambiente interno em Málaga',
			status: 'propuesta'
		},
		'essential-items-for-wedding-rentals': {
			slug: 'itens-essenciais-locacao-casamento',
			keyword: 'itens essenciais na locação para casamento em Málaga',
			status: 'propuesta'
		},
		'making-the-most-of-wedding-rentals': {
			slug: 'aproveitar-ao-maximo-a-locacao-para-casamento',
			keyword: 'aproveitar ao máximo a locação para casamento',
			status: 'propuesta'
		},
		'wedding-rentals-online': {
			slug: 'locacao-casamento-online',
			keyword: 'locação para casamento online em Málaga',
			status: 'propuesta'
		},
		'wedding-rentals-near-me': {
			slug: 'locacao-casamento-perto-de-mim',
			keyword: 'locação para casamento perto de mim',
			status: 'propuesta'
		},
		'eco-friendly-wedding-rental-options': {
			slug: 'locacao-sustentavel-casamento-malaga',
			keyword: 'locação sustentável para casamento em Málaga',
			status: 'propuesta'
		},
		'tips-for-reducing-wedding-rental-costs': {
			slug: 'economizar-na-locacao-para-casamento',
			keyword: 'economizar na locação para casamento',
			status: 'propuesta'
		},
		'questions-to-ask-wedding-rental-companies': {
			slug: 'perguntas-para-fazer-na-locacao-para-casamento',
			keyword: 'perguntas para fazer na locação para casamento',
			status: 'propuesta'
		},
		'pros-and-cons-of-wedding-rentals': {
			slug: 'pros-e-contras-locacao-para-casamento',
			keyword: 'prós e contras da locação para casamento',
			status: 'propuesta'
		},
		'all-in-one-wedding-rental-packages': {
			slug: 'pacotes-completos-locacao-para-casamento',
			keyword: 'pacotes completos de locação para casamento em Málaga',
			status: 'propuesta'
		},
		'how-to-compare-wedding-rental-quotes': {
			slug: 'comparar-orcamentos-locacao-para-casamento',
			keyword: 'comparar orçamentos de locação para casamento em Málaga',
			status: 'propuesta'
		},
		'latest-trends-in-wedding-rentals': {
			slug: 'tendencias-locacao-para-casamento',
			keyword: 'tendências na locação para casamento em Málaga',
			status: 'propuesta'
		},
		'managing-last-minute-wedding-rental-changes': {
			slug: 'mudancas-ultima-hora-locacao-para-casamento',
			keyword: 'mudanças de última hora na locação para casamento em Málaga',
			status: 'propuesta'
		},
		'protecting-your-wedding-rental-items': {
			slug: 'protecao-danos-locacao-para-casamento',
			keyword: 'proteção contra danos na locação para casamento em Málaga',
			status: 'propuesta'
		},
		'timeline-for-booking-wedding-rentals': {
			slug: 'quando-reservar-a-locacao-para-casamento',
			keyword: 'quando reservar a locação para casamento em Málaga',
			status: 'propuesta'
		},
		'weather-considerations-for-outdoor-rentals': {
			slug: 'condicoes-climaticas-locacao-para-casamento',
			keyword: 'condições climáticas na locação para casamento em Málaga',
			status: 'propuesta'
		},
		'audio-visual-rental-for-training-sessions': {
			slug: 'material-audiovisual-treinamento',
			keyword: 'material audiovisual para treinamento em Málaga',
			status: 'propuesta'
		},
		'audio-visual-rental-for-gala-dinners': {
			slug: 'material-audiovisual-jantar-gala',
			keyword: 'material audiovisual para jantar de gala em Málaga',
			status: 'propuesta'
		},
		'audio-visual-rental-for-remote-presentations': {
			slug: 'aluguel-de-audiovisual-para-apresentacoes-remotas',
			keyword: 'aluguel de audiovisual para apresentações remotas em Málaga',
			status: 'propuesta'
		},
		'audio-visual-rental-for-virtual-events': {
			slug: 'aluguel-de-audiovisual-para-eventos-virtuais',
			keyword: 'aluguel de audiovisual para eventos virtuais em Málaga',
			status: 'propuesta'
		},
		'news-malaga-event-gear-delivers-flawless-audiovisual-production-at-progold-summit-2026-in-torremolinos':
			{
				slug: 'producao-audiovisual-progold-summit-2026-torremolinos',
				keyword: 'produção audiovisual do PROGOLD SUMMIT 2026 em Torremolinos',
				status: 'propuesta'
			},
		'news-malaga-event-gear-supplies-display-screens-for-exhibitor-stands-at-ecoc-2026-in-malaga': {
			slug: 'telas-de-estande-ecoc-2026-malaga',
			keyword: 'telas de estande da ECOC 2026 em Málaga',
			status: 'propuesta'
		},
		'news-malaga-event-gear-delivers-flawless-audiovisual-production-for-bmotion-in-benahavis': {
			slug: 'producao-audiovisual-bmotion-benahavis',
			keyword: 'produção audiovisual Bmotion em Benahavís',
			status: 'propuesta'
		},
		'news-malaga-event-gear-delivers-premium-technical-support-for-bmotions-high-profile-corporate-project-in-marbella':
			{
				slug: 'suporte-tecnico-bmotion-marbella',
				keyword: 'suporte técnico Bmotion em Marbella',
				status: 'propuesta'
			},
		'news-malaga-event-gear-unveils-new-rebranded-website': {
			slug: 'novo-site-malaga-event-gear',
			keyword: 'novo site da Malaga Event Gear',
			status: 'propuesta'
		},
		'7-years-of-support-for-neighborhood-council-community-meeting-in-malaga-spain': {
			slug: 'reuniao-neighborhood-council-malaga',
			keyword: 'reunião comunitária do Neighborhood Council em Málaga',
			status: 'propuesta'
		},
		'audio-visual-rental-for-weddings': {
			slug: 'aluguel-de-audiovisual-para-casamento',
			keyword: 'aluguel de audiovisual para casamento em Málaga',
			status: 'propuesta'
		},
		'audio-visual-rental-for-sports-events': {
			slug: 'aluguel-de-audiovisual-para-eventos-esportivos',
			keyword: 'aluguel de audiovisual para eventos esportivos em Málaga',
			status: 'propuesta'
		},
		'audio-visual-rental-for-small-businesses': {
			slug: 'aluguel-de-audiovisual-para-pequenas-empresas',
			keyword: 'aluguel de audiovisual para pequenas empresas em Málaga',
			status: 'propuesta'
		},
		'audio-visual-rental-for-religious-events': {
			slug: 'aluguel-de-audiovisual-para-eventos-religiosos',
			keyword: 'aluguel de audiovisual para eventos religiosos em Málaga',
			status: 'propuesta'
		},
		'audio-visual-rental-for-outdoor-events': {
			slug: 'aluguel-de-audiovisual-para-eventos-ao-ar-livre',
			keyword: 'aluguel de audiovisual para eventos ao ar livre em Málaga',
			status: 'propuesta'
		},
		'audio-visual-rental-for-music-performances': {
			slug: 'aluguel-de-audiovisual-para-shows',
			keyword: 'aluguel de audiovisual para shows em Málaga',
			status: 'propuesta'
		},
		'audio-visual-rental-for-charity-fundraisers': {
			slug: 'aluguel-de-audiovisual-para-eventos-beneficentes',
			keyword: 'aluguel de audiovisual para eventos beneficentes em Málaga',
			status: 'propuesta'
		},
		'audio-visual-rental-for-art-exhibitions': {
			slug: 'aluguel-de-audiovisual-para-exposicoes-de-arte',
			keyword: 'aluguel de audiovisual para exposições de arte em Málaga',
			status: 'propuesta'
		},
		'audio-visual-rental-for-private-parties': {
			slug: 'aluguel-de-audiovisual-para-festas-particulares',
			keyword: 'aluguel de audiovisual para festas particulares em Málaga',
			status: 'propuesta'
		},
		'audio-visual-hire-near-me-in-malaga-spain': {
			slug: 'aluguel-de-audiovisual-perto-de-mim',
			keyword: 'aluguel de audiovisual perto de mim',
			status: 'propuesta'
		},
		'audio-video-rental-near-me-in-malaga-spain': {
			slug: 'aluguel-de-audio-e-video-perto-de-mim',
			keyword: 'aluguel de áudio e vídeo perto de mim',
			status: 'propuesta'
		},
		'how-audio-visual-rental-works': {
			slug: 'como-funciona-o-aluguel-de-audiovisual',
			keyword: 'como funciona o aluguel de audiovisual em Málaga',
			status: 'propuesta'
		},
		'how-to-customize-av-rental-packages': {
			slug: 'personalizar-pacotes-aluguel-audiovisual',
			keyword: 'personalizar pacotes de aluguel de audiovisual em Málaga',
			status: 'propuesta'
		},
		'av-equipment-consultations': {
			slug: 'orientacao-aluguel-de-audiovisual',
			keyword: 'orientação sobre aluguel de audiovisual em Málaga',
			status: 'propuesta'
		},
		'av-cable-management': {
			slug: 'organizacao-de-cabos-audiovisuais',
			keyword: 'organização de cabos audiovisuais em Málaga',
			status: 'propuesta'
		},
		'benefits-of-audio-visual-rental': {
			slug: 'vantagens-do-aluguel-de-audiovisual',
			keyword: 'vantagens do aluguel de audiovisual em Málaga',
			status: 'propuesta'
		},
		'common-av-rental-mistakes': {
			slug: 'erros-comuns-aluguel-audiovisual',
			keyword: 'erros comuns no aluguel de audiovisual em Málaga',
			status: 'propuesta'
		},
		'audio-visual-rental-companies': {
			slug: 'empresas-de-aluguel-de-audiovisual',
			keyword: 'empresas de aluguel de audiovisual em Málaga',
			status: 'propuesta'
		},
		'audio-visual-rental-company': {
			slug: 'empresa-de-aluguel-de-audiovisual-em-malaga',
			keyword: 'empresa de aluguel de audiovisual em Málaga',
			status: 'propuesta'
		},
		'audio-visual-rental-safety-guidelines': {
			slug: 'diretrizes-seguranca-aluguel-audiovisual-malaga',
			keyword: 'diretrizes de segurança para aluguel de audiovisual em Málaga',
			status: 'propuesta'
		},
		'audio-visual-rental-planning-timeline': {
			slug: 'cronograma-planejamento-aluguel-audiovisual',
			keyword: 'cronograma de planejamento do aluguel de audiovisual em Málaga',
			status: 'propuesta'
		},
		'av-system-troubleshooting': {
			slug: 'solucao-de-problemas-em-sistemas-audiovisuais',
			keyword: 'solução de problemas em sistemas audiovisuais em Málaga',
			status: 'propuesta'
		},
		'what-renting-av-gear-in-malaga-taught-me-about-smart-business': {
			slug: 'o-que-o-aluguel-audiovisual-em-malaga-me-ensinou-sobre-negocios',
			keyword: 'o que o aluguel audiovisual em Málaga me ensinou sobre negócios',
			status: 'propuesta'
		},
		'outdoor-movie-screen-and-projector-rental': {
			slug: 'aluguel-de-tela-de-cinema-ao-ar-livre-malaga',
			keyword: 'aluguel de tela de cinema ao ar livre em Málaga',
			status: 'propuesta'
		},
		'billie-jean-king-cup-2024-sound-and-lighting': {
			slug: 'iluminacao-som-billie-jean-king-cup-2024-malaga',
			keyword: 'Billie Jean King Cup 2024 em Málaga',
			status: 'propuesta'
		},
		'conference-table-microphone-rental': {
			slug: 'aluguel-microfone-de-mesa-reunioes',
			keyword: 'aluguel de microfone de mesa para reuniões em Málaga',
			status: 'propuesta'
		},
		'lectern-rental': {
			slug: 'aluguel-de-pulpito-malaga',
			keyword: 'aluguel de púlpito em Málaga',
			status: 'propuesta'
		},
		'wireless-handheld-microphone-rental': {
			slug: 'aluguel-microfone-de-mao-sem-fio-malaga',
			keyword: 'aluguel de microfone de mão sem fio em Málaga',
			status: 'propuesta'
		},
		'tinkle-easyjet-event-2026-sound-and-technician': {
			slug: 'evento-tinkle-easyjet-malaga-som-tecnico',
			keyword: 'evento Tinkle e easyJet em Málaga',
			status: 'propuesta'
		},
		'stage-platform-rental': {
			slug: 'aluguel-plataformas-de-palco-malaga',
			keyword: 'aluguel de plataformas de palco em Málaga',
			status: 'propuesta'
		},
		'mice-events-in-malaga': {
			slug: 'eventos-mice-malaga',
			keyword: 'eventos MICE em Málaga',
			status: 'propuesta'
		},
		'how-to-organize-a-congress-in-malaga': {
			slug: 'como-organizar-um-congresso-em-malaga',
			keyword: 'como organizar um congresso em Málaga',
			status: 'propuesta'
		},
		'awards-ceremony-production': {
			slug: 'cerimonia-de-premiacao-malaga',
			keyword: 'cerimônia de premiação em Málaga',
			status: 'propuesta'
		},
		'keynote-speaker-av-requirements': {
			slug: 'requisitos-audiovisuais-palestrante-principal-malaga',
			keyword: 'requisitos audiovisuais de um palestrante principal em Málaga',
			status: 'propuesta'
		},
		'hotel-in-house-av-vs-independent-av-supplier': {
			slug: 'audiovisual-do-hotel-ou-fornecedor-independente-malaga',
			keyword: 'audiovisual do hotel ou fornecedor independente em Málaga',
			status: 'propuesta'
		},
		'incentive-trip-event-planning': {
			slug: 'planejar-viagem-de-incentivo-malaga',
			keyword: 'viagem de incentivo para Málaga',
			status: 'propuesta'
		},
		'company-offsite-av-malaga': {
			slug: 'audiovisual-offsite-de-empresa-malaga',
			keyword: 'audiovisual para um offsite de empresa em Málaga',
			status: 'propuesta'
		},
		'mice-group-accommodation': {
			slug: 'hospedagem-grupos-mice-malaga',
			keyword: 'hospedagem para grupos MICE em Málaga',
			status: 'propuesta'
		}
	}
} satisfies LocaleContentMap;
