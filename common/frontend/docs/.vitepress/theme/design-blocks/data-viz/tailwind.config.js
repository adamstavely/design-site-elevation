import app from '../../../../../tailwind.config.js';

/** The Data viz pictures use the app's Tailwind classes. They're only made for these files, and only work inside `.vp-raw`, so they can't change the rest of the site. */
export default {
  ...app,
  content: { relative: true, files: ['./**/*.vue', '../demos/{AnatomyPicture,RuleExample}.vue', '../../../../../src/components/ui/{AppIcon,UiAnnounce,UiBullets,UiButton,UiDisclosure,UiGridPanel,UiInput,UiLink,UiNumber,UiPanel,UiPill,UiTable,UiTabs}.vue'] },
  important: ':where(.vp-raw)',
};
