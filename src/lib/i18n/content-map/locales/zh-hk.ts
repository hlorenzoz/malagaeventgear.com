import type { LocaleContentMap } from '../schema.ts';

export default {
	pages: {
		'/': { path: '/', keyword: '馬拉加 視聽器材租借', status: 'propuesta' },
		'/about-us/': { path: '/關於我們/', keyword: '馬拉加 視聽器材租借公司', status: 'propuesta' },
		'/contact/': { path: '/聯絡我們/', keyword: '馬拉加 視聽器材租借報價', status: 'propuesta' },
		'/equipment/': {
			path: '/器材/',
			keyword: '馬拉加 投影機熒幕燈光音響租借',
			status: 'propuesta'
		},
		'/packages/': { path: '/套餐/', keyword: '馬拉加 活動租借套餐價格', status: 'propuesta' },
		'/faq/': { path: '/常見問題/', keyword: '馬拉加 器材租借常見問題', status: 'propuesta' },
		'/meet-the-team/': {
			path: '/認識團隊/',
			keyword: '馬拉加 視聽器材租借團隊',
			status: 'propuesta'
		},
		'/blog/': { path: '/網誌/', keyword: '馬拉加 活動策劃網誌', status: 'propuesta' },
		'/blog/categories/': { path: '/網誌/分類/', keyword: '網誌文章分類', status: 'propuesta' },
		'/sitemap/': { path: '/網站地圖/', keyword: '網站地圖', status: 'propuesta' },
		'/privacy-policy/': { path: '/私隱政策/', keyword: '私隱政策', status: 'propuesta' },
		'/terms-of-service/': { path: '/服務條款/', keyword: '服務條款', status: 'propuesta' },
		'/gdpr/': { path: '/資料保障/', keyword: 'GDPR 資料保障', status: 'propuesta' },
		'/cookie-policy/': { path: '/cookie政策/', keyword: '網站Cookie政策', status: 'propuesta' },
		'/thank-you/': { path: '/多謝/' }
	},
	segments: { category: '分類', author: '作者' },
	packages: {
		eco: { slug: '經濟套餐', keyword: '馬拉加 小型派對音響燈光套餐', status: 'propuesta' },
		wedding: { slug: '婚禮套餐', keyword: '馬拉加 婚禮音響燈光咪高峰套餐', status: 'propuesta' },
		'product-presentation': {
			slug: '產品發佈套餐',
			keyword: '馬拉加 新品發佈投影機熒幕套餐',
			status: 'propuesta'
		},
		'basic-mice': {
			slug: '基本會議套餐',
			keyword: '馬拉加 小型企業會議器材套餐',
			status: 'propuesta'
		},
		mice: { slug: '會展套餐', keyword: '馬拉加 大型會展音響投影套餐', status: 'propuesta' }
	},
	categories: {
		'audio-visual-rental': { slug: '影音器材租借', name: '影音器材租借' },
		'corporate-enterprise': { slug: '商業活動', name: '商業活動' },
		events: { slug: '活動', name: '活動' },
		gadgets: { slug: '電子產品', name: '電子產品' },
		news: { slug: '新聞', name: '新聞' },
		weddings: { slug: '婚宴', name: '婚禮' }
	},
	posts: {
		'sound-system-rental': {
			slug: '音響系統租借',
			keyword: '馬拉加 音響系統租借',
			status: 'propuesta'
		},
		'projector-rental': {
			slug: '投影機租借',
			keyword: '馬拉加 投影機租借',
			status: 'propuesta'
		},
		'tv-screen-rental': {
			slug: '電視熒幕租借',
			keyword: '馬拉加 電視熒幕租借',
			status: 'propuesta'
		},
		'av-technician-hire': {
			slug: '視聽技術人員租用',
			keyword: '馬拉加 視聽技術人員租用',
			status: 'propuesta'
		},
		'technical-support-for-events': {
			slug: '活動現場技術支援',
			keyword: '馬拉加 活動現場技術支援',
			status: 'propuesta'
		},
		'stage-monitor-rental': {
			slug: '舞台監聽喇叭租借',
			keyword: '馬拉加 舞台監聽喇叭租借',
			status: 'propuesta'
		},
		'video-switcher-rental': {
			slug: '影像切換器租借',
			keyword: '馬拉加 影像切換器租借',
			status: 'propuesta'
		},
		'audio-system-calibration': {
			slug: '音響系統調校',
			keyword: '馬拉加 音響系統調校',
			status: 'propuesta'
		},
		'audio-visual-rental': {
			slug: '活動視聽租借',
			keyword: '馬拉加 活動視聽租借',
			status: 'propuesta'
		},
		'audio-visual-rental-for-conferences': {
			slug: '會議視聽租借',
			keyword: '馬拉加 會議視聽租借',
			status: 'propuesta'
		},
		'audio-visual-rental-for-corporate-events': {
			slug: '企業活動視聽租借',
			keyword: '馬拉加 企業活動視聽租借',
			status: 'propuesta'
		},
		'audio-visual-rental-for-product-launches': {
			slug: '產品發佈會視聽租借',
			keyword: '馬拉加 產品發佈會視聽租借',
			status: 'propuesta'
		},
		'event-technology-service': {
			slug: '活動燈光舞台搭建',
			keyword: '馬拉加 活動燈光舞台搭建',
			status: 'propuesta'
		},
		'audio-visual-rental-for-corporate-meetings': {
			slug: '董事會視聽租借',
			keyword: '馬拉加 董事會視聽租借',
			status: 'propuesta'
		},
		'audio-visual-rental-for-press-conferences': {
			slug: '記者會視聽租借',
			keyword: '馬拉加 記者會視聽租借',
			status: 'propuesta'
		},
		'audio-visual-rental-for-seminars': {
			slug: '研討會視聽租借',
			keyword: '馬拉加 研討會視聽租借',
			status: 'propuesta'
		},
		'audio-visual-rental-for-trade-shows': {
			slug: '展覽視聽租借',
			keyword: '馬拉加 展覽視聽租借',
			status: 'propuesta'
		},
		'audiovisual-equipment-rental-service': {
			slug: '視聽設備租賃',
			keyword: '馬拉加 視聽設備租賃',
			status: 'propuesta'
		},
		'headset-lavalier-microphone-rental': {
			slug: '頭戴式領夾式咪高峰租借',
			keyword: '馬拉加 頭戴式及領夾式咪高峰租借',
			status: 'propuesta'
		},
		'stage-lighting-rental': {
			slug: '舞台燈光租借',
			keyword: '馬拉加 舞台燈光租借',
			status: 'propuesta'
		},
		'stage-uplighting': {
			slug: '上照氣氛燈租借',
			keyword: '馬拉加 上照氣氛燈租借',
			status: 'propuesta'
		},
		'stage-lighting-for-weddings': {
			slug: '婚禮舞台燈光',
			keyword: '馬拉加 婚禮舞台燈光',
			status: 'propuesta'
		},
		'lighting-ideas-for-wedding-rentals': {
			slug: '婚禮燈光構思',
			keyword: '馬拉加 婚禮燈光構思',
			status: 'propuesta'
		},
		'smoke-machine-rental': {
			slug: '煙霧機租借',
			keyword: '馬拉加 煙霧機租借',
			status: 'propuesta'
		},
		'wedding-rentals': {
			slug: '婚禮器材租借',
			keyword: '馬拉加 婚禮器材租借',
			status: 'propuesta'
		},
		'how-to-choose-wedding-rentals': {
			slug: '如何選擇婚禮器材租借方案',
			keyword: '馬拉加 如何選擇婚禮器材租借方案',
			status: 'propuesta'
		},
		'unique-wedding-ceremony-rentals': {
			slug: '婚禮儀式音響',
			keyword: '馬拉加 婚禮儀式音響',
			status: 'propuesta'
		},
		'outdoor-wedding-rental-considerations': {
			slug: '戶外婚禮器材租借',
			keyword: '馬拉加 戶外婚禮器材租借',
			status: 'propuesta'
		},
		'indoor-wedding-rental-essentials': {
			slug: '室內婚禮器材租借',
			keyword: '馬拉加 室內婚禮器材租借',
			status: 'propuesta'
		},
		'essential-items-for-wedding-rentals': {
			slug: '婚禮器材租借必備清單',
			keyword: '馬拉加 婚禮器材租借必備清單',
			status: 'propuesta'
		},
		'making-the-most-of-wedding-rentals': {
			slug: '善用婚禮器材租借',
			keyword: '在馬拉加善用婚禮器材租借',
			status: 'propuesta'
		},
		'wedding-rentals-online': {
			slug: '婚禮器材租借網上預約',
			keyword: '馬拉加 婚禮器材租借網上預約',
			status: 'propuesta'
		},
		'wedding-rentals-near-me': {
			slug: '附近的婚禮器材租借',
			keyword: '馬拉加 附近的婚禮器材租借',
			status: 'propuesta'
		},
		'eco-friendly-wedding-rental-options': {
			slug: '環保婚禮器材租借',
			keyword: '馬拉加 環保婚禮器材租借',
			status: 'propuesta'
		},
		'tips-for-reducing-wedding-rental-costs': {
			slug: '婚禮器材租借省錢貼士',
			keyword: '馬拉加 婚禮器材租借省錢貼士',
			status: 'propuesta'
		},
		'questions-to-ask-wedding-rental-companies': {
			slug: '婚禮器材租借必問問題',
			keyword: '馬拉加 婚禮器材租借必問問題',
			status: 'propuesta'
		},
		'pros-and-cons-of-wedding-rentals': {
			slug: '婚禮器材租借優缺點',
			keyword: '馬拉加 婚禮器材租借優缺點',
			status: 'propuesta'
		},
		'all-in-one-wedding-rental-packages': {
			slug: '婚禮器材租借一站式套餐',
			keyword: '馬拉加 婚禮器材租借一站式套餐',
			status: 'propuesta'
		},
		'how-to-compare-wedding-rental-quotes': {
			slug: '如何比較婚禮器材租借報價',
			keyword: '馬拉加 如何比較婚禮器材租借報價',
			status: 'propuesta'
		},
		'latest-trends-in-wedding-rentals': {
			slug: '婚禮器材租借最新趨勢',
			keyword: '馬拉加 婚禮器材租借最新趨勢',
			status: 'propuesta'
		},
		'managing-last-minute-wedding-rental-changes': {
			slug: '婚禮器材租借臨時更改',
			keyword: '馬拉加 婚禮器材租借臨時更改',
			status: 'propuesta'
		},
		'protecting-your-wedding-rental-items': {
			slug: '婚禮器材租借損壞保障',
			keyword: '馬拉加 婚禮器材租借損壞保障',
			status: 'propuesta'
		},
		'timeline-for-booking-wedding-rentals': {
			slug: '婚禮器材租借預訂時間表',
			keyword: '馬拉加 婚禮器材租借預訂時間表',
			status: 'propuesta'
		},
		'weather-considerations-for-outdoor-rentals': {
			slug: '婚禮器材租借天氣規劃',
			keyword: '馬拉加 婚禮器材租借天氣規劃',
			status: 'propuesta'
		},
		'audio-visual-rental-for-training-sessions': {
			slug: '培訓視聽租借',
			keyword: '馬拉加 培訓視聽租借',
			status: 'propuesta'
		},
		'audio-visual-rental-for-gala-dinners': {
			slug: '晚宴視聽租借',
			keyword: '馬拉加 晚宴視聽租借',
			status: 'propuesta'
		},
		'audio-visual-rental-for-remote-presentations': {
			slug: '遠端簡報視聽租借',
			keyword: '馬拉加 遠端簡報視聽租借',
			status: 'propuesta'
		},
		'audio-visual-rental-for-virtual-events': {
			slug: '網上活動視聽租借',
			keyword: '馬拉加 網上活動視聽租借',
			status: 'propuesta'
		},
		'news-malaga-event-gear-delivers-flawless-audiovisual-production-at-progold-summit-2026-in-torremolinos':
			{
				slug: '托雷莫利諾斯2026年峰會視聽製作',
				keyword: '托雷莫利諾斯PROGOLD SUMMIT 2026視聽製作',
				status: 'propuesta'
			},
		'news-malaga-event-gear-supplies-display-screens-for-exhibitor-stands-at-ecoc-2026-in-malaga': {
			slug: '光通訊展2026展位熒幕安裝',
			keyword: '馬拉加ECOC 2026展位熒幕',
			status: 'propuesta'
		},
		'news-malaga-event-gear-delivers-flawless-audiovisual-production-for-bmotion-in-benahavis': {
			slug: '貝納阿維斯活動視聽製作',
			keyword: '貝納阿維斯Bmotion視聽製作',
			status: 'propuesta'
		},
		'news-malaga-event-gear-delivers-premium-technical-support-for-bmotions-high-profile-corporate-project-in-marbella':
			{
				slug: '馬貝拉活動技術支援',
				keyword: '馬貝拉Bmotion技術支援',
				status: 'propuesta'
			},
		'news-malaga-event-gear-unveils-new-rebranded-website': {
			slug: '品牌煥新網站上線',
			keyword: 'Malaga Event Gear全新網站',
			status: 'propuesta'
		},
		'7-years-of-support-for-neighborhood-council-community-meeting-in-malaga-spain': {
			slug: '社區會議音響支援',
			keyword: '馬拉加Neighborhood Council社區會議',
			status: 'propuesta'
		},
		'audio-visual-rental-for-weddings': {
			slug: '婚禮視聽租借',
			keyword: '馬拉加 婚禮視聽租借',
			status: 'propuesta'
		},
		'audio-visual-rental-for-sports-events': {
			slug: '體育賽事視聽租借',
			keyword: '馬拉加 體育賽事視聽租借',
			status: 'propuesta'
		},
		'audio-visual-rental-for-small-businesses': {
			slug: '中小企業視聽租借',
			keyword: '馬拉加 中小企業視聽租借',
			status: 'propuesta'
		},
		'audio-visual-rental-for-religious-events': {
			slug: '宗教活動視聽租借',
			keyword: '馬拉加 宗教活動視聽租借',
			status: 'propuesta'
		},
		'audio-visual-rental-for-outdoor-events': {
			slug: '戶外活動視聽租借',
			keyword: '馬拉加 戶外活動視聽租借',
			status: 'propuesta'
		},
		'audio-visual-rental-for-music-performances': {
			slug: '音樂表演視聽租借',
			keyword: '馬拉加 音樂表演視聽租借',
			status: 'propuesta'
		},
		'audio-visual-rental-for-charity-fundraisers': {
			slug: '慈善籌款活動視聽租借',
			keyword: '馬拉加 慈善籌款活動視聽租借',
			status: 'propuesta'
		},
		'audio-visual-rental-for-art-exhibitions': {
			slug: '藝術展視聽租借',
			keyword: '馬拉加 藝術展視聽租借',
			status: 'propuesta'
		},
		'audio-visual-rental-for-private-parties': {
			slug: '私人派對視聽租借',
			keyword: '馬拉加私人派對視聽租借',
			status: 'propuesta'
		},
		'audio-visual-hire-near-me-in-malaga-spain': {
			slug: '附近的活動視聽租借',
			keyword: '馬拉加 附近的活動視聽租借',
			status: 'propuesta'
		},
		'audio-video-rental-near-me-in-malaga-spain': {
			slug: '附近的影音租借',
			keyword: '馬拉加 附近的影音租借',
			status: 'propuesta'
		},
		'how-audio-visual-rental-works': {
			slug: '視聽租借如何運作',
			keyword: '馬拉加 視聽租借如何運作',
			status: 'propuesta'
		},
		'how-to-customize-av-rental-packages': {
			slug: '如何自訂活動視聽租借套餐',
			keyword: '馬拉加 如何自訂活動視聽租借套餐',
			status: 'propuesta'
		},
		'av-equipment-consultations': {
			slug: '視聽租借諮詢',
			keyword: '馬拉加 視聽租借諮詢',
			status: 'propuesta'
		},
		'av-cable-management': {
			slug: '視聽線材管理',
			keyword: '馬拉加 視聽線材管理',
			status: 'propuesta'
		},
		'benefits-of-audio-visual-rental': {
			slug: '活動視聽租借的好處',
			keyword: '馬拉加 活動視聽租借的好處',
			status: 'propuesta'
		},
		'common-av-rental-mistakes': {
			slug: '活動視聽租借常見錯誤',
			keyword: '馬拉加 活動視聽租借常見錯誤',
			status: 'propuesta'
		},
		'audio-visual-rental-companies': {
			slug: '活動視聽租借公司怎樣選',
			keyword: '馬拉加 活動視聽租借公司怎樣選',
			status: 'propuesta'
		},
		'audio-visual-rental-company': {
			slug: '老牌活動視聽租借公司',
			keyword: '馬拉加 老牌活動視聽租借公司',
			status: 'propuesta'
		},
		'audio-visual-rental-safety-guidelines': {
			slug: '視聽租借安全指引',
			keyword: '馬拉加 視聽租借安全指引',
			status: 'propuesta'
		},
		'audio-visual-rental-planning-timeline': {
			slug: '視聽租借籌備時間表',
			keyword: '馬拉加 視聽租借籌備時間表',
			status: 'propuesta'
		},
		'av-system-troubleshooting': {
			slug: '視聽系統故障排查',
			keyword: '馬拉加 視聽系統故障排查',
			status: 'propuesta'
		},
		'what-renting-av-gear-in-malaga-taught-me-about-smart-business': {
			slug: '視聽租借生意經',
			keyword: '我在馬拉加做視聽租借學到的精明生意經',
			status: 'propuesta'
		},
		'outdoor-movie-screen-and-projector-rental': {
			slug: '戶外電影熒幕租借',
			keyword: '馬拉加 戶外電影熒幕租借',
			status: 'propuesta'
		},
		'billie-jean-king-cup-2024-sound-and-lighting': {
			slug: '網球團體賽燈光音響',
			keyword: 'Billie Jean King Cup 2024',
			status: 'propuesta'
		},
		'conference-table-microphone-rental': {
			slug: '會議桌面咪高峰租借',
			keyword: '馬拉加 會議桌面咪高峰租借',
			status: 'propuesta'
		},
		'lectern-rental': {
			slug: '演講台租借',
			keyword: '馬拉加 演講台租借',
			status: 'propuesta'
		},
		'wireless-handheld-microphone-rental': {
			slug: '無線手持咪高峰租借',
			keyword: '馬拉加 無線手持咪高峰租借',
			status: 'propuesta'
		},
		'tinkle-easyjet-event-2026-sound-and-technician': {
			slug: '市中心活動音響與技術人員',
			keyword: 'Tinkle easyJet活動',
			status: 'propuesta'
		},
		'stage-platform-rental': {
			slug: '舞台平台租借',
			keyword: '馬拉加 舞台平台租借',
			status: 'propuesta'
		},
		'mice-events-in-malaga': {
			slug: '會展活動',
			keyword: '馬拉加 會展活動',
			status: 'propuesta'
		},
		'how-to-organize-a-congress-in-malaga': {
			slug: '如何在馬拉加籌辦一場大會',
			keyword: '如何在馬拉加籌辦一場大會',
			status: 'propuesta'
		},
		'awards-ceremony-production': {
			slug: '頒獎典禮',
			keyword: '馬拉加 頒獎典禮',
			status: 'propuesta'
		},
		'keynote-speaker-av-requirements': {
			slug: '主題演講講者視聽需求',
			keyword: '馬拉加 主題演講講者視聽需求',
			status: 'propuesta'
		},
		'hotel-in-house-av-vs-independent-av-supplier': {
			slug: '酒店自有視聽還是獨立視聽供應商',
			keyword: '馬拉加 酒店自有視聽還是獨立視聽供應商',
			status: 'propuesta'
		},
		'incentive-trip-event-planning': {
			slug: '馬拉加獎勵旅遊活動策劃',
			keyword: '馬拉加獎勵旅遊活動策劃',
			status: 'propuesta'
		},
		'company-offsite-av-malaga': {
			slug: '馬拉加公司外出會議視聽租借',
			keyword: '馬拉加公司外出會議視聽租借',
			status: 'propuesta'
		},
		'mice-group-accommodation': {
			slug: '會展團體酒店住宿',
			keyword: '馬拉加 會展團體酒店住宿',
			status: 'propuesta'
		}
	}
} satisfies LocaleContentMap;
