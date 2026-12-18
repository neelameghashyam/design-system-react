/**
 * Every text the kit shows or reads out by itself. Apps translate them all at once with
 * `<CoreUiProvider messages={…}>`, and a component's own prop still wins.
 */
export interface CoreUiMessages {
  // Shared
  close: string;
  loading: string;
  search: string;
  noResults: string;
  remove: (name: string) => string;
  menu: string;
  skipToContent: string;
  // Atoms
  opensInNewTab: string;
  // Molecules
  moreAvatars: (count: number) => string;
  breadcrumb: string;
  showHiddenPages: string;
  chooseDate: string;
  previousMonth: string;
  nextMonth: string;
  loadOptionsFailed: string;
  showOptions: string;
  addOption: (search: string) => string;
  cancel: string;
  confirm: string;
  openCalendar: string;
  startDate: string;
  endDate: string;
  chooseFile: string;
  fileRejected: (rejected: { file: File; reason: 'type' | 'size' | 'count' }) => string;
  increase: string;
  decrease: string;
  showPassword: string;
  hidePassword: string;
  pages: string;
  previousPage: string;
  nextPage: string;
  page: (page: number) => string;
  pinCharacter: (position: number, length: number) => string;
  /** A star of Rating. */
  stars: (count: number) => string;
  /** A read-only Rating. */
  rated: (value: number, max: number) => string;
  clearSearch: string;
  select: string;
  noOptions: string;
  progress: string;
  stepCompleted: string;
  stepNeedsAttention: string;
  // Organisms
  commandsTitle: string;
  recent: string;
  loadResultsFailed: string;
  selectAllRows: string;
  selectRow: (row: string) => string;
  rowDetails: (row: string) => string;
  actions: string;
  loadingRows: string;
  noData: string;
  mainNavigation: string;
  navigation: string;
  showOnlyIcons: string;
  notifications: string;
}

/** The kit's English texts, the default. Spread them to change only a few. */
export const defaultMessages: CoreUiMessages = {
  close: 'Close',
  loading: 'Loading',
  search: 'Search…',
  noResults: 'No results',
  remove: (name) => `Remove ${name}`,
  menu: 'Menu',
  skipToContent: 'Skip to content',
  opensInNewTab: '(opens in a new tab)',
  moreAvatars: (count) => `${count} more`,
  breadcrumb: 'Breadcrumb',
  showHiddenPages: 'Show hidden pages',
  chooseDate: 'Choose a date',
  previousMonth: 'Previous month',
  nextMonth: 'Next month',
  loadOptionsFailed: 'Could not load options',
  showOptions: 'Show options',
  addOption: (search) => `Add “${search}”`,
  cancel: 'Cancel',
  confirm: 'Confirm',
  openCalendar: 'Open calendar',
  startDate: 'Start date',
  endDate: 'End date',
  chooseFile: 'Choose a file or drop it here',
  fileRejected: ({ file, reason }) =>
    ({
      type: `${file.name} is not an accepted type.`,
      size: `${file.name} is too large.`,
      count: `${file.name} was not added, because there are too many files.`,
    })[reason],
  increase: 'Increase',
  decrease: 'Decrease',
  showPassword: 'Show password',
  hidePassword: 'Hide password',
  pages: 'Pages',
  previousPage: 'Previous page',
  nextPage: 'Next page',
  page: (page) => `Page ${page}`,
  pinCharacter: (position, length) => `Character ${position} of ${length}`,
  stars: (count) => (count === 1 ? '1 star' : `${count} stars`),
  rated: (value, max) => `Rated ${value} out of ${max}`,
  clearSearch: 'Clear search',
  select: 'Select…',
  noOptions: 'No options',
  progress: 'Progress',
  stepCompleted: 'Completed',
  stepNeedsAttention: 'Needs attention',
  commandsTitle: 'Search and commands',
  recent: 'Recent',
  loadResultsFailed: 'Could not load results',
  selectAllRows: 'Select all rows',
  selectRow: (row) => `Select ${row}`,
  rowDetails: (row) => `Details of ${row}`,
  actions: 'Actions',
  loadingRows: 'Loading…',
  noData: 'No data to display',
  mainNavigation: 'Main',
  navigation: 'Navigation',
  showOnlyIcons: 'Show only icons',
  notifications: 'Notifications (F8)',
};
