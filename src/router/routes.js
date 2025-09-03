import HomePage from '../pages/HomePage.vue'
import FiesdaPage from '../pages/FiesdaPage.vue'
import EcomonPage from '../pages/EcomonPage.vue'
import ImprintPage from '../pages/ImprintPage.vue'
import MainLayout from '../layouts/MainLayout.vue'
import UseCasesPage from '../pages/UseCasesPage.vue'
import ErrorNotFound from '../pages/ErrorNotFoundPage.vue'
import PrivacyPolicyPage from '../pages/PrivacyPolicyPage.vue'
import ContactPage from '../pages/ContactPage.vue'
import AdminPage from '../pages/AdminPage.vue'
import EmptyLayout from '../layouts/EmptyLayout.vue'
import PartnerStatementsPage from 'src/pages/PartnerStatementsPage.vue'

const createLocaleRoutes = (suffix = '', localeMeta = {}) => [
  {
    path: `/`,
    component: MainLayout,
    children: [
      {
        path: `${suffix}`,
        component: HomePage,
        meta: {
          title: localeMeta.homeTitle,
          description: localeMeta.homeDescription,
          keywords: localeMeta.homeKeywords,
        },
      },
      {
        path: `ecomon${suffix}`,
        component: EcomonPage,
        meta: {
          title: localeMeta.ecomonTitle,
          description: localeMeta.ecomonDescription,
          keywords: localeMeta.ecomonKeywords,
        },
      },
      {
        path: `fiesda${suffix}`,
        component: FiesdaPage,
        meta: {
          title: localeMeta.fiesdaTitle,
          description: localeMeta.fiesdaDescription,
          keywords: localeMeta.fiesdaKeywords,
        },
      },
      {
        path: `imprint${suffix}`,
        component: ImprintPage,
        meta: {
          title: localeMeta.imprintTitle,
          description: localeMeta.imprintDescription,
          keywords: localeMeta.imprintKeywords,
        },
      },
      {
        path: `privacy-policy${suffix}`,
        component: PrivacyPolicyPage,
        meta: {
          title: localeMeta.privacyPolicyTitle,
          description: localeMeta.privacyPolicyDescription,
          keywords: localeMeta.privacyPolicyKeywords,
        },
      },
      {
        path: `use-cases${suffix}`,
        component: UseCasesPage,
        meta: {
          title: localeMeta.useCasesTitle,
          description: localeMeta.useCasesDescription,
          keywords: localeMeta.useCasesKeywords,
        },
      },
      {
        path: `contact${suffix}`,
        component: ContactPage,
        meta: {
          title: localeMeta.contactTitle,
          description: localeMeta.contactDescription,
          keywords: localeMeta.contactKeywords,
        },
      },
      {
        path: `partner-statements${suffix}`,
        component: PartnerStatementsPage,
        meta: {
          title: localeMeta.PartnerStatementsTitle,
          description: localeMeta.PartnerStatementsDescription,
          keywords: localeMeta.PartnerStatementsKeywords,
        },
      },
      {
        path: 'admin',
        component: AdminPage,
        meta: {
          title: 'Admin Page',
          description: 'Admin page for managing content',
          keywords: 'admin, management, content',
        },
      },
    ],
  },
]

// Define routes with locale-specific metadata
const routes = [
  ...createLocaleRoutes('', {
    homeTitle: 'Intelligente ESG- und Nachhaltigkeitslösungen',
    homeDescription: 'Willkommen auf der Startseite unserer Website',
    homeKeywords: 'Startseite, Willkommen',
    ecomonTitle: 'Ecomon Seite',
    ecomonDescription: 'Erfahren Sie mehr über Ecomon',
    ecomonKeywords: 'Ecomon, Produkte, Lösungen',
    fiesdaTitle: 'Fiesda Seite',
    fiesdaDescription: 'Entdecken Sie unsere Fiesda Produkte und Lösungen',
    fiesdaKeywords: 'Fiesda, Produkte, Lösungen',
    imprintTitle: 'Impressum - Ecomon',
    imprintDescription: 'Impressumsinformationen für Ecomon',
    imprintKeywords: 'Impressum, Ecomon, Unternehmensinformationen',
    privacyPolicyTitle: 'Datenschutzerklärung - Ecomon',
    privacyPolicyDescription: 'Datenschutzerklärung für Ecomon',
    privacyPolicyKeywords: 'Datenschutzerklärung, Benutzer, GDPR, Datenschutz',
    useCasesTitle: 'Nutzungsfall',
    useCasesDescription: 'Nutzungsfall unserer Produkte und Lösungen',
    useCasesKeywords: 'Nutzungsfall, Produkte, Lösungen',
    contactTitle: 'Kontaktseite',
    contactDescription: 'Kontaktinformationen für Ecomon',
    contactKeywords: 'Kontakt, Österreich',
    PartnerStatementsTitle: 'Partner Statements',
    PartnerStatementsDescription: 'Partner Statements und Erfahrungen',
    PartnerStatementsKeywords: 'Partner, Statements, Erfahrungen',
  }),
  ...createLocaleRoutes('/en', {
    homeTitle: 'Intelligent ESG & Sustainability Solutions',
    homeDescription: 'Welcome to the homepage of our website',
    homeKeywords: 'home, homepage, welcome',
    ecomonTitle: 'Ecomon Page',
    ecomonDescription: 'Learn more about Ecomon',
    ecomonKeywords: 'ecomon, products, solutions',
    fiesdaTitle: 'Fiesda Page',
    fiesdaDescription: 'Discover our Fiesda products and solutions',
    fiesdaKeywords: 'fiesda, products, solutions',
    imprintTitle: 'Imprint - Ecomon',
    imprintDescription: 'Imprint information for Ecomon',
    imprintKeywords: 'imprint, Ecomon, company information',
    privacyPolicyTitle: 'Privacy Policy - Ecomon',
    privacyPolicyDescription: 'Privacy policy information for Ecomon',
    privacyPolicyKeywords: 'privacy policy, users, GDPR, data protection',
    useCasesTitle: 'Use cases',
    useCasesDescription: 'Use cases of our products and solutions',
    useCasesKeywords: 'Use cases, products, solutions',
    contactTitle: 'Contact Us Page',
    contactDescription: 'Contact information for Ecomon',
    contactKeywords: 'Contact, Austria',
    PartnerStatementsTitle: 'Partner Statements',
    PartnerStatementsDescription: 'Partner statements and experiences',
    PartnerStatementsKeywords: 'Partner, statements, experiences',
  }),
  {
    path: '/:catchAll(.*)*',
    component: EmptyLayout,
    children: [
      {
        path: '',
        component: ErrorNotFound,
        meta: {
          title: 'Page Not Found',
          description: 'Sorry, the page you are looking for does not exist',
        },
      },
    ],
  },
]

export default routes
