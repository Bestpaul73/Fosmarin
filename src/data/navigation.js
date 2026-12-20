// Temporarily unpublished Use Cases; keep their labels and source content for client approval.
const unpublishedUseCaseIds = new Set(['ports-and-harbours', 'search-and-rescue-support']);

// Temporarily unpublished news sections; retain their labels for later use.
const unpublishedNewsSectionIds = new Set(['press-releases', 'media-gallery', 'workshops']);

// Temporarily unpublished pages; remove the path from this set to restore publication.
const unpublishedPagePaths = new Set(['/resources']);

// The Contact page currently shows only its form.
const unpublishedContactSectionIds = new Set(['get-in-touch', 'social-media-links']);

export const navigation = [
  {
    title: 'About',
    path: '/about',
    sections: [
      {
        title: 'Project Overview',
        id: 'project-overview',
      },
      {
        title: 'Mission & Vision',
        id: 'mission-and-vision',
      },
      {
        title: 'Objectives',
        id: 'objectives',
      },
      {
        title: 'Research Activities',
        id: 'research-activities',
      },
      {
        title: 'Impact',
        id: 'impact',
      },
      {
        title: 'EU Funding',
        id: 'eu-funding',
      },
      {
        title: 'Consortium at a Glance',
        id: 'consortium-at-a-glance',
      },
      {
        title: 'Roles & Contributions',
        id: 'roles-and-contributions',
      },
    ],
  },

  {
    title: 'The Challenge',
    path: '/challenge',
    sections: [
      {
        title: 'Global Context',
        id: 'global-context',
      },
      {
        title: 'Threats to Subsea Cables',
        id: 'threats-to-subsea-cables',
      },
      {
        title: 'Current Gaps',
        id: 'current-gaps',
      },
      {
        title: 'Why Action is Needed',
        id: 'why-action-is-needed',
      },
      {
        title: 'Policy & EU Actions',
        id: 'policy-and-eu-actions',
      },
    ],
  },

  {
    title: 'Use Cases',
    path: '/use-cases',
    sections: [
      {
        title: 'Telecom Cables Protection',
        id: 'telecom-cables-protection',
      },
      {
        title: 'Power Cables Monitoring',
        id: 'power-cables-monitoring',
      },
      {
        title: 'Offshore Wind Farms',
        id: 'offshore-wind-farms',
      },
      {
        title: 'Pipelines Monitoring',
        id: 'pipelines-monitoring',
      },
      {
        title: 'Ports & Harbours',
        id: 'ports-and-harbours',
      },
      {
        title: 'Shallow Water Monitoring',
        id: 'shallow-water-monitoring',
      },
      {
        title: 'Search & Rescue Support',
        id: 'search-and-rescue-support',
      },
    ].filter(({ id }) => !unpublishedUseCaseIds.has(id)),
  },

  {
    title: 'Technology',
    path: '/technology',
    sections: [
      {
        title: 'How It Works',
        id: 'how-it-works',
      },
      {
        title: 'Multi-Parameter Monitoring',
        id: 'multi-parameter-monitoring',
      },
      {
        title: 'Predictive Analytics & AI',
        id: 'predictive-analytics-and-ai',
      },
      {
        title: 'System Architecture & Components',
        id: 'system-architecture-and-components',
      },
      {
        title: 'Data Processing & Algorithms',
        id: 'data-processing-and-algorithms',
      },
      {
        title: 'Integration, Interoperability & Security',
        id: 'integration-interoperability-and-security',
      },
    ],
  },

  {
    title: 'News',
    path: '/news',
    sections: [
      {
        title: 'News',
        id: 'latest-news',
      },
      {
        title: 'Press Releases',
        id: 'press-releases',
      },
      {
        title: 'Media Gallery',
        id: 'media-gallery',
      },
      {
        title: 'Workshops',
        id: 'workshops',
      },
      {
        title: 'Events',
        id: 'events',
      },
    ].filter(({ id }) => !unpublishedNewsSectionIds.has(id)),
  },

  {
    title: 'Resources',
    path: '/resources',
    sections: [
      {
        title: 'Publications',
        id: 'publications',
      },
      {
        title: 'Deliverables',
        id: 'deliverables',
      },
      {
        title: 'Reports',
        id: 'reports',
      },
      {
        title: 'Presentations',
        id: 'presentations',
      },
      {
        title: 'Videos',
        id: 'videos',
      },
      {
        title: 'Brochures',
        id: 'brochures',
      },
      {
        title: 'Newsletter',
        id: 'newsletter',
      },
      {
        title: 'FAQs',
        id: 'faqs',
      },
    ],
  },

  {
    title: 'Contact Us',
    path: '/contact',
    sections: [
      {
        title: 'Contact Form',
        id: 'contact-form',
      },
      {
        title: 'Get in Touch',
        id: 'get-in-touch',
      },
      {
        title: 'Social Media Links',
        id: 'social-media-links',
      },
    ].filter(({ id }) => !unpublishedContactSectionIds.has(id)),
  },
].filter(({ path }) => !unpublishedPagePaths.has(path));
