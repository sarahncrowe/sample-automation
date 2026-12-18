class PersonalSiteHome {
  nav: string;
  navBrand: string;
  navLinks: string;
  usingAINavLink: string;
  projectsNavLink: string;
  mobileMenuToggle: string;
  mobileMenu: string;
  heroSection: string;
  aboutSection: string;
  experienceSection: string;
  skillsSection: string;
  contactSection: string;
  heroHeading: string;
  aboutText: string;
  images: string;
  githubLink: string;
  linkedinLink: string;
  contactEmail: string;
  experienceList: string;
  experienceCards: string;
  experienceModal: string;
  modalClose: string;
  modalTitle: string;
  modalCompany: string;
  modalDescription: string;
  modalTags: string;
  modalPrev: string;
  modalNext: string;
  darkModeToggle: string;
  skillTags: string;
  skillLinks: string;
  practicesSkills: string;

  constructor() {
    this.nav = '[data-testid="navbar"]';
    this.navBrand = '[data-testid="nav-brand"]';
    this.navLinks = '[data-testid="nav-links"] a';
    this.usingAINavLink = '[data-testid="nav-link-using-ai"]';
    this.projectsNavLink = '[data-testid="nav-link-projects"]';
    this.mobileMenuToggle = '[data-testid="mobile-menu-toggle"]';
    this.mobileMenu = '[data-testid="mobile-menu"]';
    this.heroSection = '[data-testid="hero-section"]';
    this.aboutSection = '[data-testid="about-section"]';
    this.experienceSection = '[data-testid="experience-section"]';
    this.skillsSection = '[data-testid="skills-section"]';
    this.contactSection = '[data-testid="contact-section"]';
    this.heroHeading = '[data-testid="hero-name"]';
    this.aboutText = '[data-testid="about-bio"]';
    this.images = 'img';
    this.githubLink = '[data-testid="contact-github"]';
    this.linkedinLink = '[data-testid="contact-linkedin"]';
    this.contactEmail = '[data-testid="contact-email"]';
    this.experienceList = '[data-testid="experience-list"]';
    this.experienceCards = '[data-testid^="experience-card-"]';
    this.experienceModal = '[data-testid="experience-modal"]';
    this.modalClose = '[data-testid="modal-close"]';
    this.modalTitle = '[data-testid="modal-title"]';
    this.modalCompany = '[data-testid="modal-company"]';
    this.modalDescription = '[data-testid="modal-description"]';
    this.modalTags = '[data-testid="modal-tags"]';
    this.modalPrev = '[data-testid="modal-prev"]';
    this.modalNext = '[data-testid="modal-next"]';
    this.darkModeToggle = '[data-testid="dark-mode-toggle"]';
    this.skillTags = '[data-testid="skill-tag"]';
    // skill pills share one testid; those with a website render as links, the rest as plain text
    this.skillLinks = 'a[data-testid="skill-tag"]';
    this.practicesSkills = '[data-testid="skills-category-practices"]';
  }

  mobileNavLink(id: string): string {
    return `[data-testid="mobile-nav-link-${id}"]`;
  }

  experienceCard(index: number): string {
    return `[data-testid="experience-card-${index}"]`;
  }
}

export const personalSiteHome = new PersonalSiteHome();
