export type VisibilityLevel = 'Public' | 'Association Only' | 'Committee Only' | 'Household Only' | 'Private';

export type IssueLifecycleStatus =
  | 'Reported'
  | 'Acknowledged'
  | 'Assigned'
  | 'In Progress'
  | 'Resolved'
  | 'Verified'
  | 'Closed'
  | 'On Hold'
  | 'Reopened'
  | 'Duplicate'
  | 'Rejected';

export interface OrganisationProfile {
  name: string;
  regNumber: string;
  orgType: string;
  contactEmail: string;
  contactPhone: string;
  billingCycle: string;
  city: string;
  wardOrLocality: string;
  totalUnits: string;
}

export interface UnitRecord {
  id: string;
  block: string;
  number: string;
  floor: string;
  unitType: string;
  occupancy: string;
  dues: number;
}

export interface ResidentRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  unitLabel: string;
  roleType: string;
  verification: 'Pending' | 'Verified';
}

export interface IssueNote {
  text: string;
  at: string;
}

export interface IssueTicket {
  id: string;
  title: string;
  category: string;
  scope: 'apartment' | 'civic';
  visibility: VisibilityLevel;
  location: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  status: IssueLifecycleStatus;
  assignedTo: string;
  desc: string;
  noteHistory: IssueNote[];
  createdAt: string;
}

export interface NoticeItem {
  id: string;
  title: string;
  category: string;
  body: string;
  visibility: VisibilityLevel;
  date: string;
}

export interface PollOption {
  label: string;
  votes: number;
}

export interface PollItem {
  id: string;
  question: string;
  votedIndex: number | null;
  options: PollOption[];
}

export interface LedgerTransaction {
  id: string;
  txType: 'Income' | 'Expense';
  category: string;
  approval: string;
  amount: number;
  note: string;
  date: string;
}

export interface DocumentRecord {
  id: string;
  title: string;
  category: string;
  version: string;
  access: VisibilityLevel;
  refLink: string;
  date: string;
}

export interface NeighbourhoodWorkspaceState {
  lang: 'en' | 'ta';
  activeTab: 'setup' | 'residents' | 'issues' | 'notices-polls' | 'finance-docs';
  issueFilterScope: 'all' | 'apartment' | 'civic';
  showIntroOnLoad: boolean;
  tutorialStep: number;
  org: OrganisationProfile;
  units: UnitRecord[];
  residents: ResidentRecord[];
  issues: IssueTicket[];
  notices: NoticeItem[];
  polls: PollItem[];
  transactions: LedgerTransaction[];
  documents: DocumentRecord[];
}
