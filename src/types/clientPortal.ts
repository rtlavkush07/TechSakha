export type ProjectHealth = 'On Track' | 'Ahead of Schedule' | 'Action Needed';

export type MilestoneStatus = 'completed' | 'in-progress' | 'upcoming';

export type DocumentCategory = 
  | 'All'
  | 'SOW & Contracts' 
  | 'Architecture & Tech Specs' 
  | 'Design & Prototypes' 
  | 'QA & Audits' 
  | 'API Docs & Credentials' 
  | 'Billing & Invoices';

export type FileType = 'pdf' | 'figma' | 'doc' | 'code' | 'sheet' | 'zip';

export type RequestType = 
  | 'sprint_status' 
  | 'scope_adjustment' 
  | 'technical_query' 
  | 'schedule_review' 
  | 'urgent_blocker';

export type RequestPriority = 'low' | 'medium' | 'high' | 'urgent';

export type RequestStatus = 'pending' | 'in_review' | 'resolved';

export interface ProjectMilestone {
  id: string;
  title: string;
  phase: string;
  status: MilestoneStatus;
  progress: number; // 0 to 100
  startDate: string;
  targetDate: string;
  deliverables: string[];
  notes?: string;
}

export interface DocumentSection {
  heading: string;
  body: string;
  bullets?: string[];
}

export interface ProjectDocument {
  id: string;
  title: string;
  category: Exclude<DocumentCategory, 'All'>;
  fileType: FileType;
  fileSize: string;
  version: string;
  updatedDate: string;
  author: string;
  authorRole: string;
  summary: string;
  downloadUrl?: string;
  thumbnailType?: 'pdf' | 'image' | 'sheet' | 'code' | 'figma';
  thumbnailBadge?: string;
  imagePreviewUrl?: string;
  pdfPages?: {
    pageNumber: number;
    title: string;
    subtitle?: string;
    content: string;
    keyPoints?: string[];
    footerNote?: string;
  }[];
  sheetData?: {
    tableName: string;
    headers: string[];
    rows: (string | number)[][];
    summaryRow?: (string | number)[];
  };
  codeSnippet?: {
    language: string;
    filename: string;
    code: string;
  };
  uiTokensPreview?: {
    designSystemName: string;
    componentsCount: number;
    colorPalette: { name: string; hex: string }[];
    typographyScale: string[];
  };
  previewContent?: {
    referenceNumber: string;
    effectiveDate: string;
    signatories: string[];
    executiveSummary: string;
    sections: DocumentSection[];
  };
}

export interface UpdateRequest {
  id: string;
  projectId: string;
  requestType: RequestType;
  subject: string;
  description: string;
  priority: RequestPriority;
  createdAt: string;
  status: RequestStatus;
  assignedTo: string;
  response?: {
    author: string;
    role: string;
    message: string;
    respondedAt: string;
  };
}

export interface TeamContact {
  name: string;
  role: string;
  email: string;
  phone: string;
  availability: string;
}

export interface ProjectActivity {
  id: string;
  timestamp: string;
  actor: string;
  action: string;
  type: 'deploy' | 'doc' | 'milestone' | 'test' | 'meeting';
}

export interface ClientProject {
  id: string;
  code: string;
  name: string;
  clientName: string;
  clientCompany: string;
  serviceCategory: string;
  status: 'In Active Development' | 'Staging & Final QA' | 'In User Acceptance Testing' | 'Delivered & Support';
  overallProgress: number; // 0 to 100
  health: ProjectHealth;
  startDate: string;
  targetDeliveryDate: string;
  currentSprint: string;
  totalSprints: number;
  completedTasksInSprint: number;
  totalTasksInSprint: number;
  nextMilestone: string;
  nextMilestoneDate: string;
  stagingUrl?: string;
  repoAccess?: string;
  figmaUrl?: string;
  leadArchitect: TeamContact;
  projectManager: TeamContact;
  milestones: ProjectMilestone[];
  documents: ProjectDocument[];
  activities: ProjectActivity[];
  updateRequests: UpdateRequest[];
}
