// Complete inventory of shipped software, platforms, apps, scrapers & AI systems (zero internal repo names or file sizes)

export const SOFTWARE_CATEGORIES = [
  { id: 'all', labelEN: 'All (63)', labelNL: 'Alles (63)' },
  { id: 'ai-mcp', labelEN: 'AI, Agents & MCP', labelNL: 'AI, Agents & MCP' },
  { id: 'crm-ops', labelEN: 'CRMs, Portals & Ops', labelNL: 'CRM’s, Portalen & Ops' },
  { id: 'pos-mobile', labelEN: 'POS & Mobile Apps', labelNL: 'POS & Mobiele Apps' },
  { id: 'scraping-outreach', labelEN: 'Scraping, Leads & Outreach', labelNL: 'Scraping, Leads & Outbound' },
  { id: 'homemade', labelEN: 'Marketplace Ecosystem', labelNL: 'Marktplaats Ecosysteem' },
  { id: 'web-experiments', labelEN: 'Websites & Utilities', labelNL: 'Websites & Utilities' },
]

export const SHIPPED_SOFTWARE = [
  // AI, Agents & MCP
  { name: 'Persistent Agent Memory MCP', org: 'AI Infra', cat: 'ai-mcp', type: 'MCP Server', descEN: 'Model Context Protocol server giving AI agents persistent cross-session memory.', descNL: 'Model Context Protocol server voor persistent geheugen tussen AI-sessies.' },
  { name: 'Operations MCP Server', org: 'AI Infra', cat: 'ai-mcp', type: 'MCP Server', descEN: 'Containerized MCP server bridging AI assistants directly with live marketplace operations.', descNL: 'MCP-server die AI-assistenten direct koppelt aan live marktplaatsoperaties.' },
  { name: 'Automated Email MCP', org: 'AI Infra', cat: 'ai-mcp', type: 'MCP Server', descEN: 'Model Context Protocol bridge for automated email workflows and template dispatch.', descNL: 'Model Context Protocol koppeling voor geautomatiseerde e-mailworkflows.' },
  { name: 'WhatsApp AI CRM Agent', org: 'AI Agent', cat: 'ai-mcp', type: '24/7 Support', descEN: 'Conversational AI agent wired directly into WhatsApp and CRM lead pipelines.', descNL: 'Conversationele WhatsApp AI-agent direct gekoppeld aan CRM-pipelines.' },
  { name: 'Kitchen Launchpad AI', org: 'Food-Tech', cat: 'ai-mcp', type: 'AI Platform', descEN: 'AI-assisted launchpad for onboarding and configuring new culinary storefronts.', descNL: 'AI-ondersteund launchpad voor het opzetten van nieuwe keukens en storefronts.' },
  { name: 'Chef Scribe Content Engine', org: 'Food-Tech', cat: 'ai-mcp', type: 'AI Engine', descEN: 'Automated menu copy and culinary storytelling generator for independent chefs.', descNL: 'Geautomatiseerde menu- en contentengine voor zelfstandige chefs.' },
  { name: 'AI Image-to-Image Food Enhancer', org: 'Food-Tech', cat: 'ai-mcp', type: 'AI Vision', descEN: 'Image-to-image AI enhancer turning phone snapshots into studio-grade food visuals.', descNL: 'Image-to-image AI die telefoonfoto’s omzet naar studiokwaliteit foodfotografie.' },
  { name: 'Bulk AI Image Pipeline', org: 'AI Tooling', cat: 'ai-mcp', type: 'Batch AI', descEN: 'High-throughput batch AI image generation pipeline for catalog and campaign assets.', descNL: 'Batch AI-beeldgeneratiepipeline voor catalogus- en campagne-assets.' },
  { name: 'Internal AI Workflow App', org: 'AI Tooling', cat: 'ai-mcp', type: 'AI App', descEN: 'Custom AI interface built for internal team automation and prompt workflows.', descNL: 'Maatwerk AI-applicatie voor interne teamautomatisering.' },
  { name: 'Interactive Operational Manual', org: 'AI Tooling', cat: 'ai-mcp', type: 'SOP Tooling', descEN: 'Guided operational handbook and AI-assisted SOP assistant.', descNL: 'Interactief operationeel handboek en AI-ondersteunde SOP-assistent.' },
  { name: 'Modular Agent Skill Runner', org: 'AI Infra', cat: 'ai-mcp', type: 'Agent Skill', descEN: 'Reusable agent skill specification for automated multi-step task execution.', descNL: 'Herbruikbare agent-skill voor geautomatiseerde taakuitvoering.' },

  // CRMs, Portals & Ops
  { name: 'Executive B2B Revenue CRM', org: 'Custom CRM', cat: 'crm-ops', type: 'Production CRM', descEN: 'Full-featured production CRM with custom pipelines, team roles, and live tracking.', descNL: 'Volledige productie-CRM met maatwerk pipelines en teampermissies.' },
  { name: 'Partner & Merchant Onboarding CRM', org: 'Custom CRM', cat: 'crm-ops', type: 'Production CRM', descEN: 'Dedicated CRM engineered for high-volume partner and merchant onboarding.', descNL: 'Specifiek CRM gebouwd voor partner- en merchant-onboarding.' },
  { name: 'Outbound Sales Pipeline CRM', org: 'Custom CRM', cat: 'crm-ops', type: 'Production CRM', descEN: 'Serverless sales pipeline and lead tracking application with custom stages.', descNL: 'Maatwerk salespipeline en leadtracking applicatie.' },
  { name: 'Calendar Scheduling Platform', org: 'Booking Ops', cat: 'crm-ops', type: 'Scheduling App', descEN: 'Custom booking and calendar availability scheduling platform.', descNL: 'Maatwerk boekings- en beschikbaarheidskalender.' },
  { name: 'Marketplace Operations Dashboard', org: 'Food-Tech', cat: 'crm-ops', type: 'Ops Dashboard', descEN: 'Custom operations dashboard extending marketplace order and dispatch data.', descNL: 'Maatwerk operationeel dashboard voor bestellingen en planning.' },
  { name: 'KPI & Performance Analytics Suite', org: 'Analytics', cat: 'crm-ops', type: 'Analytics', descEN: 'Visual KPI, order volume, and operational performance graphing dashboard.', descNL: 'Visueel dashboard voor KPI’s, ordervolume en operationele grafieken.' },
  { name: 'Chef Margin & Pricing Calculator', org: 'FinTech Tool', cat: 'crm-ops', type: 'Calculator', descEN: 'Unit-economics, food-cost, and margin calculator built for culinary operators.', descNL: 'Marge-, kostprijs- en unit-economics calculator voor chefs.' },
  { name: 'Notion Workspace Sync Bridge', org: 'Integration', cat: 'crm-ops', type: 'Sync Engine', descEN: 'Two-way Notion workspace synchronization and operational workflow bridge.', descNL: 'Tweeweg Notion-werkruimte synchronisatie en automatiseringskoppeling.' },
  { name: 'Goals & OKR Operations Tracker', org: 'Internal Ops', cat: 'crm-ops', type: 'Ops Tracker', descEN: 'Lightweight goals, OKR, and internal operations tracker.', descNL: 'Doelen-, OKR- en interne operatietracker.' },

  // POS & Mobile Apps
  { name: 'Sunmi POS Terminal App', org: 'POS Hardware', cat: 'pos-mobile', type: 'Kotlin / Android', descEN: 'Native Kotlin Android POS application built for dedicated Sunmi terminal hardware.', descNL: 'Native Kotlin Android POS-applicatie gebouwd voor fysieke Sunmi-terminals.' },
  { name: 'In-Store Kiosk Ordering App', org: 'POS Hardware', cat: 'pos-mobile', type: 'Kiosk / POS', descEN: 'In-store and kiosk storefront ordering flow for quick-service food operations.', descNL: 'In-store & kiosk bestelervaring voor food-operaties.' },
  { name: 'Storefront & POS Companion Web', org: 'POS Hardware', cat: 'pos-mobile', type: 'Web / POS', descEN: 'Web storefront and POS companion interface for live order management.', descNL: 'Web storefront en POS-companion interface voor live orderbeheer.' },
  { name: 'Customer Mobile Ordering App', org: 'Mobile App', cat: 'pos-mobile', type: 'Android / Play', descEN: 'Production customer mobile ordering app shipped on Google Play.', descNL: 'Productie klantenapp voor mobiele bestellingen via Google Play.' },
  { name: 'Cross-Platform Delivery App', org: 'Mobile App', cat: 'pos-mobile', type: 'iOS + Android', descEN: 'Native iOS & Android consumer ordering app with TestFlight and Play Store releases.', descNL: 'Native iOS & Android consumentenapp met TestFlight en Play Store releases.' },

  // Scraping, Leads & Outreach
  { name: 'Pan-European 24-Scraper Car Monitor', org: 'Automotive', cat: 'scraping-outreach', type: '24 EU Markets', descEN: '24 concurrent scrapers monitoring European car markets with Akamai bypass & instant alerts.', descNL: '24 parallelle scrapers door heel Europa met Akamai bypass & directe alerts.' },
  { name: 'Netherlands Food Spots Map App', org: 'Geo Data', cat: 'scraping-outreach', type: '5,810+ Venues', descEN: 'Interactive Mapbox GL JS heatmap covering 4,976 Amsterdam & 834 Enschede food spots.', descNL: 'Interactieve Mapbox GL JS kaart met 4.976 Amsterdamse & 834 Enschedese horecazaken.' },
  { name: 'Fresh Leads Geo-Intelligence App', org: 'B2B Data', cat: 'scraping-outreach', type: '6 Countries', descEN: 'Multi-country (NL/BE/DE/UK/US/CA) B2B & HoReCa scraper with PC4 GeoJSON & OSINT enrichment.', descNL: 'Internationale B2B & HoReCa scraper (6 landen) met PC4 GeoJSON & OSINT-verrijking.' },
  { name: 'Dutch KvK Registry Extractor', org: 'B2B Data', cat: 'scraping-outreach', type: 'KvK Pipeline', descEN: 'Automated Dutch Chamber of Commerce (KvK) business registry extraction pipeline.', descNL: 'Geautomatiseerde KvK-handelsregister extractiepipeline voor Nederlandse bedrijven.' },
  { name: 'B2B Company & Contact Scraper', org: 'B2B Data', cat: 'scraping-outreach', type: 'Lead Engine', descEN: 'Automated B2B lead discovery and verified decision-maker extraction engine.', descNL: 'Geautomatiseerde B2B lead discovery- en extractie-engine.' },
  { name: 'Territory & Prospect Geo-Mapper', org: 'Geo Data', cat: 'scraping-outreach', type: 'Geo Tool', descEN: 'Visual territory mapping tool for local business prospecting and route planning.', descNL: 'Visuele gebiedskaart voor lokale B2B-prospectie.' },
  { name: 'Bulk Email & MX Verification Engine', org: 'Deliverability', cat: 'scraping-outreach', type: 'Verification', descEN: 'Syntax, domain, and MX-record verification engine for clean outbound lists.', descNL: 'Syntax-, domein- en MX-validatie voor schone outbound-lijsten.' },
  { name: 'Automated Outbound Email Engine', org: 'Outbound', cat: 'scraping-outreach', type: 'Email Dispatch', descEN: 'Automated outbound email dispatch and multi-step sequencing engine.', descNL: 'Geautomatiseerde outbound e-mailverzending en opvolging.' },
  { name: 'Dynamic Outreach Template System', org: 'Outbound', cat: 'scraping-outreach', type: 'Templates', descEN: 'Responsive HTML and variable-driven email template library for outreach.', descNL: 'Responsieve HTML e-mailtemplates voor outbound campagnes.' },
  { name: 'Multi-Step Cold Outreach Platform', org: 'Outbound', cat: 'scraping-outreach', type: 'Sequencer', descEN: 'Full cold outreach, sequencing, and automated follow-up orchestration system.', descNL: 'Volledig cold outreach- en opvolgsysteem.' },
  { name: 'Twilio SMS Campaign Platform', org: 'Messaging', cat: 'scraping-outreach', type: 'SMS Gateway', descEN: 'Full-stack SMS campaign and automated notification sender powered by Twilio.', descNL: 'Full-stack SMS-verzendplatform gebouwd met Twilio.' },
  { name: 'Meta Conversions API (CAPI) Server', org: 'Ad Tracking', cat: 'scraping-outreach', type: 'Server-Side', descEN: 'Server-side Meta Conversions API event pipeline for accurate ad attribution.', descNL: 'Server-side Meta Conversions API pipeline voor nauwkeurige advertentietracking.' },
  { name: 'Multi-Platform Social Autoposter', org: 'Social Ops', cat: 'scraping-outreach', type: 'Scheduler', descEN: 'Automated multi-platform social media scheduling and publishing application.', descNL: 'Geautomatiseerde social media planning en publicatie-applicatie.' },
  { name: 'High-Throughput Discord DM Engine', org: 'Community', cat: 'scraping-outreach', type: 'Go Engine', descEN: 'Compiled Go messaging engine with client/TLS fingerprint management.', descNL: 'Gecompileerde Go messaging-engine met fingerprint-beheer.' },
  { name: 'Community Outreach Automation', org: 'Community', cat: 'scraping-outreach', type: 'Go Tool', descEN: 'Go-based community outreach and automated messaging build.', descNL: 'Go-gebaseerde community outreach- en berichtautomatisering.' },
  { name: 'Growth Campaign Automation Suite', org: 'Marketing Ops', cat: 'scraping-outreach', type: 'Campaigns', descEN: 'Campaign orchestration scripts and audience segmentation workflows.', descNL: 'Campagne-orkestratie en doelgroepsegmentatie workflows.' },
  { name: 'Outbound Growth Flow Templates', org: 'Marketing Ops', cat: 'scraping-outreach', type: 'Automation', descEN: 'Targeted campaign flows and landing automation scripts.', descNL: 'Gerichte groeicampagnes en automatiseringsflows.' },
  { name: 'Automated Market Research Scraper', org: 'Research', cat: 'scraping-outreach', type: 'Intelligence', descEN: 'Automated competitor, pricing, and niche market data collection pipeline.', descNL: 'Geautomatiseerde markt- en concurrentie-onderzoekspipeline.' },

  // Marketplace Ecosystem (Homemade)
  { name: 'Marketplace Core REST API', org: 'Food-Tech', cat: 'homemade', type: 'Java Backend', descEN: 'Enterprise Java REST API with real-time order routing, security rules & CI.', descNL: 'Enterprise Java REST API met realtime orderrouting, security rules & CI.' },
  { name: 'Chef & Admin Operations Portal', org: 'Food-Tech', cat: 'homemade', type: 'Web + Native', descEN: 'Flagship merchant & admin portal wrapped for iOS & Android with automated E2E tests.', descNL: 'Vlaggenschip merchant- en adminportaal met iOS/Android builds & E2E-tests.' },
  { name: 'Merchant Operations Webapp', org: 'Food-Tech', cat: 'homemade', type: 'Web Portal', descEN: 'Dedicated web portal for chefs and operations managers.', descNL: 'Speciaal webportaal voor chefs en operationeel beheer.' },
  { name: 'Live Marketplace KPI Dashboard', org: 'Food-Tech', cat: 'homemade', type: 'Ops Dashboard', descEN: 'Real-time order, kitchen, and marketplace KPI operations dashboard.', descNL: 'Realtime dashboard voor bestellingen, keukens en marktplaats-KPI’s.' },
  { name: 'Partner & Chef Verification Flow', org: 'Food-Tech', cat: 'homemade', type: 'Onboarding', descEN: 'Automated partner and home-chef verification and onboarding flow.', descNL: 'Geautomatiseerde verificatie- en onboardingflow voor thuischefs.' },
  { name: 'Chef Onboarding Interactive Funnel', org: 'Food-Tech', cat: 'homemade', type: 'Funnel', descEN: 'Interactive multi-step onboarding funnel for new culinary partners.', descNL: 'Interactieve multi-step onboardingfunnel voor nieuwe culinaire partners.' },
  { name: 'Standalone Chef Onboarding App', org: 'Food-Tech', cat: 'homemade', type: 'Web App', descEN: 'Self-contained deployable chef onboarding web application.', descNL: 'Zelfstandig inzetbare chef-onboarding webapplicatie.' },
  { name: 'Chef Acquisition Landing Platform', org: 'Food-Tech', cat: 'homemade', type: 'Growth Web', descEN: 'Dedicated recruitment and conversion website for signing up new home chefs.', descNL: 'Wervingswebsite gericht op het aantrekken van nieuwe thuischefs.' },
  { name: 'B2B & Event Catering Portal', org: 'Food-Tech', cat: 'homemade', type: 'B2B Catering', descEN: 'Corporate event catering ordering and quote management platform.', descNL: 'Zakelijk eventcatering bestel- en offerteplatform.' },
  { name: 'Recurring Meal Subscription Engine', org: 'Food-Tech', cat: 'homemade', type: 'Subscriptions', descEN: 'Recurring weekly meal-plan subscription management platform.', descNL: 'Abonnementsplatform voor terugkerende wekelijkse maaltijdplannen.' },
  { name: 'Marketplace Lifecycle Email Suite', org: 'Food-Tech', cat: 'homemade', type: 'Email Suite', descEN: 'Transactional order receipts, chef alerts, and lifecycle HTML emails.', descNL: 'Transactionele orderbevestigingen en lifecycle HTML e-mails.' },
  { name: 'Brand Story & Press Microsite', org: 'Food-Tech', cat: 'homemade', type: 'Brand Web', descEN: 'Brand mission, story, and press microsite.', descNL: 'Merkverhaal- en missie-microsite.' },
  { name: 'Vector Brand & Design System Kit', org: 'Food-Tech', cat: 'homemade', type: 'Brand Assets', descEN: 'Vector brand identity, typography, and logo asset library.', descNL: 'Vector merkidentiteit en logo-assetbibliotheek.' },
  { name: 'Culinary Brand Name Generator', org: 'Food-Tech', cat: 'homemade', type: 'Generator', descEN: 'Automated culinary brand and kitchen name generator for new chefs.', descNL: 'Geautomatiseerde keuken- en merknaamgenerator voor nieuwe chefs.' },
  { name: 'Kitchen Quick-Start Checklist App', org: 'Food-Tech', cat: 'homemade', type: 'Onboarding', descEN: 'Step-by-step kitchen setup and compliance launch checklist app.', descNL: 'Stap-voor-stap opstart- en compliance-checklist voor nieuwe keukens.' },
  { name: 'On-Demand Chef Booking Platform', org: 'Food-Tech', cat: 'homemade', type: 'Marketplace', descEN: 'Real-time on-demand chef availability and booking web app.', descNL: 'Realtime on-demand beschikbaarheids- en boekingsplatform voor chefs.' },
  { name: 'Private Dining Chef Marketplace', org: 'Food-Tech', cat: 'homemade', type: 'Marketplace', descEN: 'Private dining and personal chef booking marketplace.', descNL: 'Private dining en persoonlijke chef-boekingsmarktplaats.' },
  { name: 'US Market Expansion Microsite', org: 'Food-Tech', cat: 'homemade', type: 'Growth Web', descEN: 'US market validation and launch landing page.', descNL: 'Amerikaanse marktvalidatie en landingspagina.' },

  // Websites & Utilities
  { name: 'Rijschool Teez Full-Stack Platform', org: 'Client Web', cat: 'web-experiments', type: 'Full-Stack Web', descEN: 'Driving school platform with student intake, pricing tiers, admin portal & instant mail.', descNL: 'Rijschoolplatform met leerlingintake, pakketten, adminportaal & directe mail.' },
  { name: 'AutoFlow Studio Platform', org: 'Internal', cat: 'web-experiments', type: 'Web + CRM', descEN: 'Bilingual (EN/NL) production website, Admin CRM, Blog CMS & Portfolio.', descNL: 'Tweetalige (EN/NL) productiewebsite, Admin CRM, Blog CMS & Portfolio.' },
  { name: 'Partner & Candidate Intake Portal', org: 'Client Web', cat: 'web-experiments', type: 'Web Portal', descEN: 'Streamlined candidate and partner application portal.', descNL: 'Gestroomlijnd aanmeld- en intakeportaal.' },
  { name: 'Interactive Web Product Prototype', org: 'Client Web', cat: 'web-experiments', type: 'Web App', descEN: 'Custom web application and interactive product concept.', descNL: 'Maatwerk webapplicatie en interactief productconcept.' },
]
