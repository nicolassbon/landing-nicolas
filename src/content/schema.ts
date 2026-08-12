export type SupportedLocale = 'es' | 'en';

export interface ProjectItem {
  id: 'nido' | 'budgeting' | 'notificationHub';
  title: string;
  projectType: string;
  dates: string;
  context: string;
  role: string;
  description: string;
  technologies: string[];
  demoUrl?: string;
  codeUrl?: string;
  demoLabel: string;
  codeLabel: string;
  brightThumbnail?: boolean;
  image: {
    src: string;
    alt: string;
    caption: string;
  };
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  tags: string[];
}

export interface LandingContent {
  locale: SupportedLocale;
  langTag: string;
  metaTitle: string;
  metaDescription: string;
  ogLocale: string;
  siteName: string;

  nav: {
    home: string;
    projects: string;
    about: string;
    contact: string;
    skipToContent: string;
    themeToggleLight: string;
    themeToggleDark: string;
    languageSwitchLabel: string;
    mainNavigationLabel: string;
    menuToggleLabel: string;
    menuToggleCloseLabel: string;
  };

  hero: {
    intro: string;
    title: string;
    valueProposition: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    techMarquee: {
      technologiesLabel: string;
      credentialLabel: string;
      credentialTitle: string;
    };
  };

  projects: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    moreProjectsCta: string;
    mobileControls: {
      prev: string;
      next: string;
      positionFormat: string;
      projectLabel: string;
      statusFormat: string;
    };
    items: ProjectItem[];
  };

  process: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    steps: ProcessStep[];
  };

  about: {
    eyebrow: string;
    headline: string;
    copy: string;
    cv: {
      downloadCta: string;
      downloadUrl: string;
    };
  };

  contact: {
    eyebrow: string;
    headline: string;
    form: {
      nameLabel: string;
      emailLabel: string;
      subjectLabel: string;
      messageLabel: string;
      submitButton: string;
      submittingButton: string;
      sendingTitle: string;
      successTitle: string;
      errorTitle: string;
      closeButton: string;
      successAction: string;
      successMessage: string;
      errorMessage: string;
      botStateMessage: string;
      validation: {
        name: string;
        email: string;
        subject: string;
        message: string;
      };
    };
    directChannels: {
      title: string;
      description: string;
      emailLabel: string;
      linkedInLabel: string;
      gitHubLabel: string;
      email: string;
      linkedIn: string;
      gitHub: string;
    };
  };

  footer: {
    identity: string;
    message: string;
    location: string;
    copy: string;
    technology: string;
  };

  statusPage: {
    successTitle: string;
    backToHome: string;
    homeUrl: string;
    notFoundTitle: string;
    notFoundMessage: string;
  };
}
