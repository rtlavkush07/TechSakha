import { ClientProject } from '../types/clientPortal';

export const INITIAL_CLIENT_PROJECTS: ClientProject[] = [
  {
    id: 'prj-apex-2026',
    code: 'TS-2026-APEX',
    name: 'Apex Global Logistics ERP & Fleet Telematics Engine',
    clientName: 'Vikram Singhania',
    clientCompany: 'Apex Freight & Supply Chain Ltd.',
    serviceCategory: 'Custom Software & Enterprise ERP/CRM',
    status: 'In User Acceptance Testing',
    overallProgress: 78,
    health: 'On Track',
    startDate: 'Aug 10, 2026',
    targetDeliveryDate: 'Nov 15, 2026',
    currentSprint: 'Sprint 6 of 8',
    totalSprints: 8,
    completedTasksInSprint: 22,
    totalTasksInSprint: 28,
    nextMilestone: 'E-Way Bill Automated Clearance & Driver PWA Stress Test',
    nextMilestoneDate: 'Oct 14, 2026',
    stagingUrl: 'https://staging-apex.techsakha-cloud.internal',
    repoAccess: 'github.com/techsakha-org/apex-logistics-core (Private)',
    figmaUrl: 'figma.com/file/techsakha-apex-driver-fleet-tokens',
    leadArchitect: {
      name: 'Rohan Sharma',
      role: 'Principal Cloud Architect',
      email: 'rohan.sharma@techsakha.com',
      phone: '+91 75997 00022',
      availability: 'Mon - Fri, 9:30 AM - 6:30 PM IST'
    },
    projectManager: {
      name: 'Priya Mehra',
      role: 'Senior Technical PM',
      email: 'priya.m@techsakha.com',
      phone: '+91 75997 00033',
      availability: 'Mon - Sat, 9:00 AM - 7:00 PM IST'
    },
    milestones: [
      {
        id: 'ms-1',
        title: 'Discovery, DB Schema & High-Concurrence Architecture',
        phase: 'Phase 1: Foundation',
        status: 'completed',
        progress: 100,
        startDate: 'Aug 10, 2026',
        targetDate: 'Aug 24, 2026',
        deliverables: [
          'PostgreSQL partitioning schema for 5M+ tracking events/month',
          'Redis pub/sub caching layer architecture design',
          'Role-Based Access Control matrix (Depot Manager, Dispatcher, Driver, Auditor)'
        ],
        notes: 'Signed off and verified by Apex technical team on Aug 24.'
      },
      {
        id: 'ms-2',
        title: 'Real-Time Telematics & GPS Stream Ingestion Service',
        phase: 'Phase 2: Ingestion Core',
        status: 'completed',
        progress: 100,
        startDate: 'Aug 25, 2026',
        targetDate: 'Sep 12, 2026',
        deliverables: [
          'High-throughput WebSocket cluster capable of 8,000 pings/sec',
          'Geofencing alert triggers for depot arrival and perimeter breaches',
          'Dead-reckoning smoothing algorithm for low-connectivity highway zones'
        ],
        notes: 'Passed stress benchmark with zero packet loss across 400 simulated trucks.'
      },
      {
        id: 'ms-3',
        title: 'Multi-Depot Driver PWA & Trip Manifest Scanner',
        phase: 'Phase 3: Field Operations',
        status: 'completed',
        progress: 100,
        startDate: 'Sep 13, 2026',
        targetDate: 'Sep 28, 2026',
        deliverables: [
          'Offline-first QR code manifest scanning with auto-sync',
          'Multilingual driver UI (Hindi, English, Punjabi)',
          'Instant proof-of-delivery e-signature capture with timestamp watermark'
        ],
        notes: 'Tested in Meerut and Delhi NCR transport hubs.'
      },
      {
        id: 'ms-4',
        title: 'Automated GST Invoicing & E-Way Bill API Gateway',
        phase: 'Phase 4: Finance & Compliance',
        status: 'in-progress',
        progress: 80,
        startDate: 'Sep 29, 2026',
        targetDate: 'Oct 14, 2026',
        deliverables: [
          'Direct integration with GSTN sandbox for one-click E-Way Bill generation',
          'Consolidated trip freight invoice generator with automated TDS deductions',
          'Fuel card allowance reconciliation engine'
        ],
        notes: 'Sandbox integration passed; moving to production GST credentials verification.'
      },
      {
        id: 'ms-5',
        title: 'Enterprise UAT & 12-Hub Pilot Fleet Rollout',
        phase: 'Phase 5: Validation',
        status: 'in-progress',
        progress: 45,
        startDate: 'Oct 05, 2026',
        targetDate: 'Oct 28, 2026',
        deliverables: [
          'Dispatch controller training across 12 regional distribution hubs',
          'Simulated load test with 50 live logistics vehicles',
          'Bug scrub sprint and SLA latency fine-tuning'
        ],
        notes: 'Currently running pilot with 24 vehicles on Western UP freight corridor.'
      },
      {
        id: 'ms-6',
        title: 'Production Cutover, Security Hardening & 24/7 Handover',
        phase: 'Phase 6: Final Deployment',
        status: 'upcoming',
        progress: 0,
        startDate: 'Oct 29, 2026',
        targetDate: 'Nov 15, 2026',
        deliverables: [
          'Multi-region AWS Kubernetes deployment with automated failover',
          'Final penetration testing certificate by Cert-In accredited auditor',
          'Comprehensive operations runbook & 60-day round-the-clock warranty period'
        ],
        notes: 'Targeting official commercial launch on Nov 15, 2026.'
      }
    ],
    documents: [
      {
        id: 'doc-apex-sow',
        title: 'Master Service Agreement & Project Scope of Work (SOW)',
        category: 'SOW & Contracts',
        fileType: 'pdf',
        fileSize: '4.2 MB',
        version: 'v2.1 (Approved)',
        updatedDate: 'Aug 10, 2026',
        author: 'Legal & Engineering Operations',
        authorRole: 'TechSakha Operations Team',
        summary: 'Fully executed commercial agreement detailing milestones, deliverables, payment schedules, and IP ownership assignment.',
        downloadUrl: '#download-sow',
        thumbnailType: 'pdf',
        thumbnailBadge: 'Signed MSA · 3 Pages',
        pdfPages: [
          {
            pageNumber: 1,
            title: 'Master Service Agreement: Technical Scope of Work',
            subtitle: 'Contract Ref: TS-SOW-2026-0810-APEX · Effective Date: August 10, 2026',
            content: 'This Master Service Agreement is entered into by and between Menace TechSakha Services Pvt. Ltd. ("TechSakha") and Apex Freight & Supply Chain Ltd. ("Client"). Under this SOW, TechSakha agrees to architect, build, and deploy an enterprise-grade cloud logistics ERP, high-throughput GPS ingestion microservices, and driver progressive web applications.',
            keyPoints: [
              'Parties: Menace TechSakha Services Pvt. Ltd. (Meerut & Delhi NCR) & Apex Freight Ltd.',
              'Total Project Timeline: 14 Weeks across 6 Defined Architectural Phases',
              'Core Focus: Real-time telemetry ingestion (<100ms), automated E-Way billing & multi-depot driver PWA',
              'Infrastructure: AWS EKS Kubernetes Cluster with automated Redis buffer'
            ],
            footerNote: 'Page 1 of 3 · TechSakha Commercial Operations · Confidential Client Document'
          },
          {
            pageNumber: 2,
            title: 'Phase Deliverables & Technical Architecture Criteria',
            subtitle: 'Section 2: Engineering Acceptance Matrix & Latency Benchmarks',
            content: 'All deliverables must satisfy strict non-functional criteria before client milestone sign-off. High-volume GPS streaming must support a sustained 8,000 requests/second with zero packet drop. Driver mobile manifests must operate offline in low-connectivity highway zones with biometric and cryptographic signature verification.',
            keyPoints: [
              'PostgreSQL partitioning schema handling 5,000,000+ monthly tracking pings',
              'Sub-second dead-reckoning geolocation smoothing algorithm for NH highway corridors',
              'Automated GST E-Way Bill generation via direct NIC sandbox API gateway',
              'Biometric driver sign-in and encrypted manifest barcode verification'
            ],
            footerNote: 'Page 2 of 3 · TechSakha Commercial Operations · Confidential Client Document'
          },
          {
            pageNumber: 3,
            title: 'IP Assignment, 60-Day Warranty & Formal Signatures',
            subtitle: 'Section 3: Commercial Terms, Warranty SLA & Authorized Signatures',
            content: 'Upon receipt of final milestone payment, TechSakha transfers 100% of all intellectual property rights, database schemas, and proprietary source code repositories to Apex Freight Ltd. TechSakha provides a 60-calendar-day warranty period with 24/7 Severity-1 incident response.',
            keyPoints: [
              'Warranty Period: 60 Calendar Days Post-Cutover with 1-hour critical response SLA',
              'Source Code Handover: Private GitHub repository ownership transfer',
              'Authorized Client Signatory: Vikram Singhania (VP Operations, Apex Freight)',
              'Authorized TechSakha Signatory: Anand Sharma (Managing Director, Menace TechSakha Services)'
            ],
            footerNote: 'Page 3 of 3 · Verified Signed & Sealed on August 10, 2026'
          }
        ],
        previewContent: {
          referenceNumber: 'TS-SOW-2026-0810-APEX',
          effectiveDate: 'August 10, 2026',
          signatories: [
            'Vikram Singhania (VP Operations, Apex Freight & Supply Chain)',
            'Anand Sharma (Managing Director, Menace TechSakha Services Pvt. Ltd.)'
          ],
          executiveSummary: 'This document defines the technical scope, timeline, engineering deliverables, acceptance criteria, and post-deployment maintenance terms for the Apex Global Logistics Enterprise ERP and Real-Time Telematics Engine.',
          sections: [
            {
              heading: '1. Project Scope & Architecture Boundaries',
              body: 'TechSakha will design, build, and deploy an enterprise-grade web ERP and progressive web application for drivers. Scope covers real-time GPS tracking ingestion, automated trip assignment, multi-depot inventory, GST e-way billing integration, and fleet maintenance workflows.',
              bullets: [
                'Web ERP Dashboard for Central Dispatch and Regional Hub Managers',
                'Mobile PWA for 2,500+ drivers with offline proof-of-delivery capture',
                'High-concurrency telematics ingestion microservice handling up to 10,000 requests/sec',
                'Full code repository handover upon final milestone sign-off'
              ]
            },
            {
              heading: '2. Warranty & Post-Go-Live Support',
              body: 'Following production cutover, TechSakha guarantees 60 calendar days of complimentary Tier-1 bug fixing, database tuning, and SLA performance monitoring with sub-2 hour emergency response window.'
            },
            {
              heading: '3. Intellectual Property Assignment',
              body: 'All custom source code, database schemas, proprietary algorithms, and brand assets developed specifically under this engagement become the exclusive property of Apex Freight upon final milestone settlement.'
            }
          ]
        }
      },
      {
        id: 'doc-apex-arch',
        title: 'Enterprise Microservices & High-Concurrence Architecture Blueprint',
        category: 'Architecture & Tech Specs',
        fileType: 'doc',
        fileSize: '8.6 MB',
        version: 'v1.4',
        updatedDate: 'Aug 22, 2026',
        author: 'Rohan Sharma',
        authorRole: 'Principal Cloud Architect',
        summary: 'Detailed system topology, database sharding strategies, WebSocket cluster configurations, and Redis pub/sub pipelines.',
        downloadUrl: '#download-arch',
        thumbnailType: 'code',
        thumbnailBadge: 'System Architecture Blueprint',
        codeSnippet: {
          language: 'typescript',
          filename: 'telematics-pipeline-cluster.ts',
          code: `// High-concurrency GPS stream processor with Redis Streams buffering
import { createClient } from 'redis';
import { Pool } from 'pg';

export class TelematicsIngestionService {
  private redis = createClient({ url: process.env.REDIS_STREAM_URL });
  private pgPool = new Pool({ max: 40, idleTimeoutMillis: 10000 });

  async handleIncomingPing(vehicleId: string, lat: number, lng: number, speed: number) {
    const payload = JSON.stringify({
      vehicleId,
      lat,
      lng,
      speed,
      timestamp: Date.now()
    });

    // Write to Redis Stream buffer (sub-2ms ingestion latency)
    await this.redis.xAdd('stream:telematics_pings', '*', { data: payload });
    
    // Broadcast to regional hub dispatchers via WebSocket channel
    await this.redis.publish(\`hub:channel:\${vehicleId.slice(0, 3)}\`, payload);
  }
}`
        },
        previewContent: {
          referenceNumber: 'TS-ARCH-2026-APEX-01',
          effectiveDate: 'August 22, 2026',
          signatories: ['Rohan Sharma (Lead Architect)', 'Apex Enterprise Architecture Review Board'],
          executiveSummary: 'Defines the structural blueprint for handling high-volume GPS telemetry from 1,200+ active trucks while guaranteeing 99.95% API uptime and sub-100ms dashboard latency.',
          sections: [
            {
              heading: '1. Data Pipeline & WebSocket Cluster',
              body: 'Incoming GPS pings pass through an AWS Application Load Balancer into stateless Node.js WebSocket workers. Raw pings are buffered in Redis Streams before batch ingestion into partitioned PostgreSQL tables, preventing DB lock contention.',
              bullets: [
                'Redis Streams buffer capacity: 50,000 pings in queue with zero memory swap',
                'PostgreSQL timeseries range partitioning: weekly partition rotation',
                'Spatial queries optimized using PostGIS ST_DWithin indices'
              ]
            },
            {
              heading: '2. Role-Based Access Control & Tenant Isolation',
              body: 'Granular permissions ensure hub managers can only query fleets assigned to their regional clusters, while central directors have full pan-India visibility.'
            }
          ]
        }
      },
      {
        id: 'doc-apex-figma',
        title: 'Driver PWA & Fleet Dispatcher Figma Design System Tokens',
        category: 'Design & Prototypes',
        fileType: 'figma',
        fileSize: '14.2 MB',
        version: 'v3.2',
        updatedDate: 'Sep 10, 2026',
        author: 'Aakash Verma',
        authorRole: 'Lead UI/UX Designer',
        summary: 'Complete component tokens, color contrast matrices for bright sunlight outdoor driver visibility, and high-fidelity interaction flows.',
        downloadUrl: '#download-figma',
        thumbnailType: 'figma',
        thumbnailBadge: 'Figma UI System · 48 Components',
        uiTokensPreview: {
          designSystemName: 'Apex Fleet & Driver Ergonomic Tokens v3.2',
          componentsCount: 48,
          colorPalette: [
            { name: 'Apex Blue (Primary)', hex: '#2563eb' },
            { name: 'Depot Slate (Base)', hex: '#0f172a' },
            { name: 'Fleet Amber (Transit)', hex: '#f59e0b' },
            { name: 'Delivery Emerald (Success)', hex: '#10b981' },
            { name: 'High-Glare Yellow (Daylight)', hex: '#facc15' },
            { name: 'Depot Dark Card', hex: '#1e293b' }
          ],
          typographyScale: [
            'Display / 32px Inter Black (Odometer)',
            'Heading 1 / 20px Inter Bold (Trip Header)',
            'Body / 14px Inter Medium (Driver Manifest)',
            'Code / 13px JetBrains Mono (Waybill Barcode)'
          ]
        },
        previewContent: {
          referenceNumber: 'FIGMA-APEX-FLEET-2026',
          effectiveDate: 'September 10, 2026',
          signatories: ['Aakash Verma (Design Lead)', 'Vikram Singhania (Client Sign-Off)'],
          executiveSummary: 'Production design kit and typography tokens engineered for high-glare transport yard environments and minimal cognitive load.',
          sections: [
            {
              heading: '1. Driver Ergonomic Usability Testing',
              body: 'Buttons feature a minimum tap target of 56px to allow effortless single-handed operation while drivers wear work gloves. High-contrast amber and emerald states ensure instant readability.',
              bullets: [
                'Primary font: Inter variable with tabular numerals for odometer reading',
                'Dark & high-contrast sun mode designed specifically for highway cabin use',
                'Zero-latency tactile vibration feedback on successful QR scan'
              ]
            }
          ]
        }
      },
      {
        id: 'doc-apex-security',
        title: 'Pre-Production Security Penetration Testing & Vulnerability Audit',
        category: 'QA & Audits',
        fileType: 'pdf',
        fileSize: '3.8 MB',
        version: 'v1.0 (Passed)',
        updatedDate: 'Oct 02, 2026',
        author: 'Cybersecurity Assurance Group',
        authorRole: 'TechSakha SecOps',
        summary: 'OWASP Top 10 penetration testing report covering SQL injection, JWT tamper protection, rate limiting, and CORS restrictions.',
        downloadUrl: '#download-sec',
        thumbnailType: 'pdf',
        thumbnailBadge: 'Cert-In Security Audit · 2 Pages',
        pdfPages: [
          {
            pageNumber: 1,
            title: 'Penetration Testing Executive Summary & Vulnerability Scorecard',
            subtitle: 'Audit Ref: SEC-AUDIT-2026-1002-APEX · Audit Date: October 02, 2026',
            content: 'A comprehensive Dynamic Application Security Testing (DAST) and Static Code Security Testing (SAST) assessment was conducted against the Apex Logistics ERP staging cluster. The evaluation analyzed authentication robustness, SQL injection resilience, WebSocket stream encryption, and multi-tenant hub isolation.',
            keyPoints: [
              'Target Environment: Staging Cluster v2.6.4 (AWS EKS, PostgreSQL 16, Redis 7)',
              'Critical Vulnerabilities: 0 (Zero)',
              'High Vulnerabilities: 0 (Zero)',
              'Medium Vulnerabilities: 2 Identified & Hotfixed in Build v2.6.4',
              'Overall Security Posture: APPROVED FOR PILOT DEPLOYMENT'
            ],
            footerNote: 'Page 1 of 2 · TechSakha SecOps Unit & Cert-In Accredited Partner'
          },
          {
            pageNumber: 2,
            title: 'OWASP Top 10 Mobile & API Compliance Matrix',
            subtitle: 'Detailed Verification Checklist',
            content: 'All API endpoints require HMAC signed request bodies and JWT Bearer authorization with 15-minute token rotation. Database queries utilize prepared parameterized statements with zero raw string concatenation.',
            keyPoints: [
              'A01 Broken Access Control: Passed (Hub level RBAC validated)',
              'A02 Cryptographic Failures: Passed (TLS 1.3 enforced, AES-GCM 256 for secrets)',
              'A03 Injection Attacks: Passed (100% prepared statements across 240 endpoints)',
              'A05 Security Misconfiguration: Passed (Strict CSP and CORS origin validation)'
            ],
            footerNote: 'Page 2 of 2 · Certified Clean & Digitally Signed'
          }
        ],
        previewContent: {
          referenceNumber: 'SEC-AUDIT-2026-1002-APEX',
          effectiveDate: 'October 02, 2026',
          signatories: ['TechSakha SecOps Lead', 'Third-Party Infosec Auditor'],
          executiveSummary: 'Comprehensive dynamic and static application security testing (DAST & SAST) executed on staging build v2.6. No critical or high severity vulnerabilities detected.',
          sections: [
            {
              heading: '1. Audit Scope & Attack Vectors Tested',
              body: 'Simulated 14,000 automated attack vectors including brute-force authentication, token replay, privilege escalation across tenant hubs, and unauthorized GPS stream eavesdropping.',
              bullets: [
                'Critical Vulnerabilities: 0 found',
                'High Vulnerabilities: 0 found',
                'Medium Vulnerabilities: 2 identified and patched (Strict Content Security Policy headers updated)',
                'Low / Informational: 3 resolved in build v2.6.2'
              ]
            }
          ]
        }
      },
      {
        id: 'doc-apex-api',
        title: 'REST & WebSocket Telematics OpenAPI 3.1 Specification',
        category: 'API Docs & Credentials',
        fileType: 'code',
        fileSize: '1.8 MB',
        version: 'v2.4',
        updatedDate: 'Sep 29, 2026',
        author: 'Backend Engineering Team',
        authorRole: 'TechSakha Core API Team',
        summary: 'Complete Swagger/OpenAPI documentation with sandbox curl examples, webhook event signatures, and HMAC-SHA256 authentication.',
        downloadUrl: '#download-api',
        thumbnailType: 'code',
        thumbnailBadge: 'OpenAPI 3.1 · REST & WebSocket',
        codeSnippet: {
          language: 'json',
          filename: 'apex-telematics-openapi.json',
          code: `{
  "openapi": "3.1.0",
  "info": {
    "title": "Apex Fleet Telematics & E-Way Bill Gateway",
    "version": "2.4.0",
    "description": "High-throughput API for GPS streams, driver manifests, and GST E-Way Bill clearance"
  },
  "servers": [
    { "url": "https://api.apex-logistics.techsakha-cloud.internal/v1" }
  ],
  "paths": {
    "/telematics/ping": {
      "post": {
        "summary": "Ingest high-frequency GPS ping from hardware dongle",
        "security": [{ "BearerAuth": [] }],
        "requestBody": {
          "required": true,
          "content": {
            "application/json": {
              "schema": {
                "type": "object",
                "properties": {
                  "vehicleId": { "type": "string", "example": "UP15-AT-4482" },
                  "latitude": { "type": "number", "example": 28.9845 },
                  "longitude": { "type": "number", "example": 77.7064 },
                  "speedKmh": { "type": "number", "example": 64.2 },
                  "fuelLevelPct": { "type": "number", "example": 78.5 }
                }
              }
            }
          }
        },
        "responses": {
          "202": { "description": "Accepted & buffered in Redis" }
        }
      }
    }
  }
}`
        },
        previewContent: {
          referenceNumber: 'API-SPEC-APEX-REST-WS',
          effectiveDate: 'September 29, 2026',
          signatories: ['TechSakha API Gateway Team'],
          executiveSummary: 'Developer specification for third-party ERP integrations and internal telematics hardware dongles.',
          sections: [
            {
              heading: '1. Authentication Protocol',
              body: 'All API requests require Bearer JWT authorization issued by the OAuth2 token endpoint. Hardware dongles authenticate via pre-shared TLS client certificates and HMAC signatures.'
            }
          ]
        }
      },
      {
        id: 'doc-apex-inv',
        title: 'Milestone 3 Delivery Sign-Off Certificate & GST Invoice',
        category: 'Billing & Invoices',
        fileType: 'sheet',
        fileSize: '740 KB',
        version: 'v1.0 (Settled)',
        updatedDate: 'Sep 30, 2026',
        author: 'Finance & Accounts',
        authorRole: 'TechSakha Accounts Desk',
        summary: 'Official milestone completion acceptance certificate and GST tax invoice for Phase 3 (Field Operations & Driver PWA).',
        downloadUrl: '#download-inv',
        thumbnailType: 'sheet',
        thumbnailBadge: 'Excel Spreadsheet · Settled',
        sheetData: {
          tableName: 'Milestone_3_DriverPWA_Settlement.xlsx',
          headers: ['Item #', 'Deliverable Description', 'Milestone Phase', 'Completion Date', 'Status', 'Net Amount (INR)'],
          rows: [
            ['1.01', 'Offline-First Driver Manifest PWA with QR Scanner', 'Phase 3', 'Sep 20, 2026', 'Accepted & Signed', '₹ 2,40,000'],
            ['1.02', 'High-Speed WebSocket Telematics Ingestion Cluster', 'Phase 3', 'Sep 24, 2026', 'Accepted & Signed', '₹ 1,80,000'],
            ['1.03', 'Multi-Depot Central Dispatch Web Portal Module', 'Phase 3', 'Sep 28, 2026', 'Accepted & Signed', '₹ 2,80,000'],
            ['1.04', 'Daily Automated Snapshot & Failover Protocol Setup', 'Phase 3', 'Sep 29, 2026', 'Accepted & Signed', '₹ 80,000'],
            ['TAX', 'CGST (9%) + SGST (9%) Applicable Tax Breakdown', 'GST 18%', 'Sep 30, 2026', 'Verified', '₹ 1,40,400']
          ],
          summaryRow: ['TOTAL', 'Milestone 3 Settled in Full via Bank Wire (UTR: HDFC0094821)', '', '', 'Paid', '₹ 9,20,400']
        },
        previewContent: {
          referenceNumber: 'INV-TS-2026-MS03',
          effectiveDate: 'September 30, 2026',
          signatories: ['Vikram Singhania (Apex)', 'Accounts Lead (TechSakha)'],
          executiveSummary: 'Milestone 3 deliverables formally accepted by Apex logistics board. Invoiced amount processed with GST input tax credit documentation attached.',
          sections: [
            {
              heading: '1. Milestone Acceptance Summary',
              body: 'Verified delivery of driver mobile PWA, offline sync protocol, and central dispatch trip manifest scanning module.'
            }
          ]
        }
      }
    ],
    activities: [
      {
        id: 'act-1',
        timestamp: 'Today at 4:15 PM',
        actor: 'Rohan Sharma (TechSakha)',
        action: 'Completed GPS stress test: 5,000 pings/sec with 0% dropped packets in staging',
        type: 'test'
      },
      {
        id: 'act-2',
        timestamp: 'Yesterday at 6:40 PM',
        actor: 'CI/CD Pipeline',
        action: 'Deployed Staging Build v2.6.4 (Optimized driver QR scanner latency to 140ms)',
        type: 'deploy'
      },
      {
        id: 'act-3',
        timestamp: 'Oct 02, 2026',
        actor: 'SecOps Team',
        action: 'Uploaded Pre-Production Security Penetration Testing & Vulnerability Audit',
        type: 'doc'
      },
      {
        id: 'act-4',
        timestamp: 'Sep 29, 2026',
        actor: 'Priya Mehra (TechSakha PM)',
        action: 'Sprint 5 Review Call held with Vikram Singhania; milestone 3 accepted',
        type: 'meeting'
      }
    ],
    updateRequests: [
      {
        id: 'req-1',
        projectId: 'prj-apex-2026',
        requestType: 'sprint_status',
        subject: 'E-Way Bill sandbox verification timeline inquiry',
        description: 'Could you give us an update on when our logistics dispatchers can start testing the live GST sandbox with our real company GSTIN?',
        priority: 'high',
        createdAt: 'Oct 01, 2026 · 11:20 AM',
        status: 'resolved',
        assignedTo: 'Priya Mehra (PM)',
        response: {
          author: 'Priya Mehra',
          role: 'Senior Technical PM',
          message: 'Hi Vikram, the sandbox credentials have been verified successfully. Your dispatch team can begin running test batches on the staging URL starting tomorrow morning at 10 AM. We will join a 30-min walkthrough.',
          respondedAt: 'Oct 01, 2026 · 2:45 PM'
        }
      },
      {
        id: 'req-2',
        projectId: 'prj-apex-2026',
        requestType: 'scope_adjustment',
        subject: 'Add WhatsApp automated trip alerts to fleet drivers',
        description: 'We would like to explore adding instant WhatsApp notification when a driver is assigned an urgent freight route. Can we estimate this as an add-on?',
        priority: 'medium',
        createdAt: 'Oct 03, 2026 · 9:15 AM',
        status: 'in_review',
        assignedTo: 'Rohan Sharma (Architect)',
        response: {
          author: 'Rohan Sharma',
          role: 'Principal Cloud Architect',
          message: 'Hi Vikram! Since we already built the WhatsApp Gateway module for our Vedmarg ERP platform, we can integrate the official WhatsApp Business Cloud API in 3 working days with zero impact on our Nov 15 launch date. We have prepared an addendum for your review.',
          respondedAt: 'Oct 03, 2026 · 1:30 PM'
        }
      }
    ]
  },
  {
    id: 'prj-carepulse-2026',
    code: 'TS-2026-CARE',
    name: 'CarePulse Telemedicine iOS & Android App Suite',
    clientName: 'Dr. Ananya Sen',
    clientCompany: 'CarePulse Health Network',
    serviceCategory: 'Native & Cross-Platform Mobile Apps',
    status: 'Staging & Final QA',
    overallProgress: 92,
    health: 'Ahead of Schedule',
    startDate: 'Jul 15, 2026',
    targetDeliveryDate: 'Oct 28, 2026',
    currentSprint: 'Sprint 8 of 8',
    totalSprints: 8,
    completedTasksInSprint: 19,
    totalTasksInSprint: 21,
    nextMilestone: 'Apple App Store & Google Play Store Final Review Submission',
    nextMilestoneDate: 'Oct 12, 2026',
    stagingUrl: 'https://testflight.apple.com/join/carepulse-internal-pilot',
    repoAccess: 'github.com/techsakha-org/carepulse-mobile (Private)',
    figmaUrl: 'figma.com/file/techsakha-carepulse-medical-mobile',
    leadArchitect: {
      name: 'Mohit Rawat',
      role: 'Lead Mobile & WebRTC Engineer',
      email: 'mohit.r@techsakha.com',
      phone: '+91 75997 00022',
      availability: 'Mon - Fri, 9:00 AM - 6:00 PM IST'
    },
    projectManager: {
      name: 'Priya Mehra',
      role: 'Senior Technical PM',
      email: 'priya.m@techsakha.com',
      phone: '+91 75997 00033',
      availability: 'Mon - Sat, 9:00 AM - 7:00 PM IST'
    },
    milestones: [
      {
        id: 'ms-c1',
        title: 'HIPAA Compliance Blueprint & End-to-End Encryption',
        phase: 'Phase 1: Security',
        status: 'completed',
        progress: 100,
        startDate: 'Jul 15, 2026',
        targetDate: 'Jul 30, 2026',
        deliverables: [
          'AES-256 local database encryption on mobile device storage',
          'HIPAA Business Associate Agreement (BAA) protocol enforcement',
          'Biometric FaceID / TouchID authentication gating'
        ],
        notes: 'Compliance verified by independent medical data privacy consultant.'
      },
      {
        id: 'ms-c2',
        title: 'Sub-Second Latency WebRTC Video Consultation Engine',
        phase: 'Phase 2: Core Video',
        status: 'completed',
        progress: 100,
        startDate: 'Aug 01, 2026',
        targetDate: 'Aug 22, 2026',
        deliverables: [
          'Multi-party encrypted WebRTC video room with adaptive bitrate',
          'In-call digital stethoscope audio stream filtering',
          'Automated session recording to HIPAA-compliant private cloud storage'
        ],
        notes: 'Achieved average 180ms round-trip latency across 4G/5G connections.'
      },
      {
        id: 'ms-c3',
        title: 'Digital Prescription, EHR & Diagnostic Lab Ordering',
        phase: 'Phase 3: Clinical Workflows',
        status: 'completed',
        progress: 100,
        startDate: 'Aug 23, 2026',
        targetDate: 'Sep 15, 2026',
        deliverables: [
          'Doctor signature canvas with tamper-evident cryptographic hash',
          'HL7/FHIR compliant patient electronic health record export',
          'Automated WhatsApp/SMS prescription download link generation'
        ],
        notes: 'Signed off by Dr. Ananya Sen and clinical department heads.'
      },
      {
        id: 'ms-c4',
        title: 'App Store Optimization & Security Penetration Testing',
        phase: 'Phase 4: Pre-Launch',
        status: 'in-progress',
        progress: 85,
        startDate: 'Sep 16, 2026',
        targetDate: 'Oct 12, 2026',
        deliverables: [
          'Apple HealthKit & Google Health Connect sync permissions',
          'App Store Privacy Nutrition Labels preparation',
          'Third-party automated OWASP Mobile Security verification'
        ],
        notes: 'Apple TestFlight Build #42 currently running with 120 clinic doctors.'
      },
      {
        id: 'ms-c5',
        title: 'Public App Store & Play Store Release',
        phase: 'Phase 5: Release',
        status: 'upcoming',
        progress: 0,
        startDate: 'Oct 13, 2026',
        targetDate: 'Oct 28, 2026',
        deliverables: [
          'Live rollout on iOS App Store & Android Google Play Store',
          'Real-time crashlytics monitoring with zero-day hotfix SLA',
          'Doctor onboarding webinars and video walk-through guides'
        ],
        notes: 'On track for worldwide release ahead of scheduled November deadline.'
      }
    ],
    documents: [
      {
        id: 'doc-care-hipaa',
        title: 'HIPAA Compliance & Data Protection Attestation Agreement',
        category: 'QA & Audits',
        fileType: 'pdf',
        fileSize: '5.1 MB',
        version: 'v2.0 (Certified)',
        updatedDate: 'Aug 04, 2026',
        author: 'Healthcare Compliance Unit',
        authorRole: 'TechSakha Infosec',
        summary: 'Certified assessment verifying encryption-at-rest, encryption-in-transit, and role-based audit trail controls for patient health information.',
        downloadUrl: '#download-hipaa',
        thumbnailType: 'pdf',
        thumbnailBadge: 'HIPAA Security Attestation · 2 Pages',
        pdfPages: [
          {
            pageNumber: 1,
            title: 'HIPAA Security Rule Compliance Certificate & Assessment',
            subtitle: 'Attestation No: HIPAA-CARE-2026-CERT · Valid Through: August 2027',
            content: 'This formal attestation certifies that the CarePulse Telemedicine mobile applications (iOS and Android) and backend WebRTC media relays conform with all requirements of Title II of the Health Insurance Portability and Accountability Act of 1996 (HIPAA) and the HITECH Act.',
            keyPoints: [
              'Technical Safeguards: AES-256 local database encryption with hardware secure enclave key storage',
              'Physical & Network Safeguards: Dedicated TLS 1.3 video relays with zero packet logging',
              'Access Controls: Strict role-based isolation between attending physicians and consulting specialists',
              'Audit Controls: Immutable access audit logs with cryptographic hash integrity'
            ],
            footerNote: 'Page 1 of 2 · Certified by Healthcare Infosec Review Board · Confidential'
          },
          {
            pageNumber: 2,
            title: 'Encryption Architecture & Emergency Protocols',
            subtitle: 'Cryptographic Standards & BAA Agreement Attestation',
            content: 'All video consultation rooms enforce end-to-end ephemeral media keys generated per consultation session and destroyed upon call termination. Patient electronic health records stored on device utilize SQLCipher with SQLITE_HAS_CODEC compilation.',
            keyPoints: [
              'Media Stream Cipher: SRTP with AES_CM_128_HMAC_SHA1_80 session negotiation',
              'Data at Rest: AES-GCM 256 with key derivation via PBKDF2 (100,000 iterations)',
              'Business Associate Agreement (BAA): Executed with cloud hosting infrastructure providers'
            ],
            footerNote: 'Page 2 of 2 · Formally Signed by Dr. Ananya Sen and TechSakha Infosec Director'
          }
        ],
        previewContent: {
          referenceNumber: 'HIPAA-CARE-2026-CERT',
          effectiveDate: 'August 04, 2026',
          signatories: ['Dr. Ananya Sen (CMO)', 'Infosec Lead (TechSakha)'],
          executiveSummary: 'Attestation confirming that the mobile and backend infrastructure adheres to HIPAA Privacy and Security Rules.',
          sections: [
            {
              heading: '1. Cryptographic Standards',
              body: 'Patient identifiable data and electronic medical records are encrypted using AES-GCM 256 with rotating keys stored in hardware security modules (HSM).'
            }
          ]
        }
      },
      {
        id: 'doc-care-figma',
        title: 'CarePulse Patient & Physician Mobile Design Tokens v4.0',
        category: 'Design & Prototypes',
        fileType: 'figma',
        fileSize: '18.4 MB',
        version: 'v4.0',
        updatedDate: 'Aug 18, 2026',
        author: 'Aakash Verma',
        authorRole: 'Lead UI/UX Designer',
        summary: 'Design library containing accessible typography scales for elderly patients, pill intake reminders, and emergency calling widgets.',
        downloadUrl: '#download-carefigma',
        thumbnailType: 'figma',
        thumbnailBadge: 'Healthcare Mobile UI · 64 Components',
        uiTokensPreview: {
          designSystemName: 'CarePulse Accessible Medical UI Tokens v4.0',
          componentsCount: 64,
          colorPalette: [
            { name: 'Clinical Teal (Primary)', hex: '#0d9488' },
            { name: 'Patient Cyan (Background)', hex: '#ecfeff' },
            { name: 'Emergency Coral (Alert)', hex: '#ef4444' },
            { name: 'Vitality Emerald (Healthy)', hex: '#10b981' },
            { name: 'Calm Navy (Text)', hex: '#0f172a' },
            { name: 'Sterile White (Card)', hex: '#ffffff' }
          ],
          typographyScale: [
            'Elderly Display / 30px Bold (Accessible BP/Heart Rate)',
            'Section Title / 18px SemiBold (Medication Schedule)',
            'Body / 15px Regular (Physician Notes)',
            'Metric Mono / 14px Tabular (Diagnostic Lab Results)'
          ]
        }
      },
      {
        id: 'doc-care-sow',
        title: 'Mobile App Suite Scope of Work & Production Agreement',
        category: 'SOW & Contracts',
        fileType: 'pdf',
        fileSize: '3.9 MB',
        version: 'v1.5',
        updatedDate: 'Jul 15, 2026',
        author: 'Contracts Desk',
        authorRole: 'TechSakha Operations',
        summary: 'Executed agreement covering iOS, Android, and WebRTC streaming server infrastructure deliverables.',
        downloadUrl: '#download-care-sow',
        thumbnailType: 'pdf',
        thumbnailBadge: 'Mobile SOW Agreement · 2 Pages',
        pdfPages: [
          {
            pageNumber: 1,
            title: 'Scope of Work: Cross-Platform Native Mobile Telemedicine Suite',
            subtitle: 'Agreement Ref: TS-CARE-SOW-2026 · Date: July 15, 2026',
            content: 'TechSakha undertakes the engineering of patient and doctor applications across iOS (Swift/SwiftUI) and Android (Kotlin/Jetpack Compose), including biometric sign-in, WebRTC video consultation, digital prescription pads, and diagnostic lab booking integrations.',
            keyPoints: [
              'Target Platforms: iOS 17+ and Android 13+',
              'Performance Benchmark: WebRTC call initiation in under 800ms',
              'Deliverable Handover: App Store and Google Play store production submissions'
            ],
            footerNote: 'Page 1 of 2 · Executed Agreement'
          },
          {
            pageNumber: 2,
            title: 'App Store Warranty & SLA Terms',
            subtitle: 'Section 2: Maintenance and Hotfix Guarantees',
            content: 'TechSakha provides 60 days of store review escalation support, crash monitoring, and zero-day patch deployments for medical staff onboarding.',
            keyPoints: [
              'Crash-Free Users Target: > 99.8%',
              'App Store Review Support: Dedicated engineer assigned during Apple and Google review cycles'
            ],
            footerNote: 'Page 2 of 2 · Formally Approved'
          }
        ]
      },
      {
        id: 'doc-care-api',
        title: 'WebRTC Signaling & Diagnostic EHR REST API Blueprint',
        category: 'API Docs & Credentials',
        fileType: 'code',
        fileSize: '2.1 MB',
        version: 'v1.8',
        updatedDate: 'Sep 02, 2026',
        author: 'Mohit Rawat',
        authorRole: 'Lead Mobile Architect',
        summary: 'Technical documentation for hospital EHR system bi-directional synchronization.',
        downloadUrl: '#download-care-api',
        thumbnailType: 'code',
        thumbnailBadge: 'WebRTC Signaling Spec',
        codeSnippet: {
          language: 'typescript',
          filename: 'webrtc-session-broker.ts',
          code: `// Secure WebRTC signaling protocol with ICE candidate exchange
export interface VideoRoomSession {
  consultationId: string;
  doctorUuid: string;
  patientUuid: string;
  sdpOffer: RTCSessionDescriptionInit;
  turnCredentials: {
    uris: string[];
    username: string;
    credential: string;
  };
}

export function generateEncryptedMeetingRoom(id: string) {
  return \`wss://rtc-telehealth.techsakha-cloud.internal/room/\${id}?token=\${process.env.RTC_SESSION_SECRET}\`;
}`
        }
      }
    ],
    activities: [
      {
        id: 'act-c1',
        timestamp: '3 hours ago',
        actor: 'Mohit Rawat',
        action: 'Pushed iOS TestFlight Build #42 with improved Bluetooth stethoscope streaming',
        type: 'deploy'
      },
      {
        id: 'act-c2',
        timestamp: 'Yesterday at 3:10 PM',
        actor: 'QA Team',
        action: 'Completed Android 15 and iOS 18 compatibility pass across 16 device models',
        type: 'test'
      },
      {
        id: 'act-c3',
        timestamp: 'Oct 01, 2026',
        actor: 'Priya Mehra',
        action: 'Completed pre-submission App Store review checklist with Dr. Sen',
        type: 'meeting'
      }
    ],
    updateRequests: [
      {
        id: 'req-c1',
        projectId: 'prj-carepulse-2026',
        requestType: 'technical_query',
        subject: 'Question on Apple Developer Program team enrollment',
        description: 'We have received the invitation to the enterprise account. Does TechSakha need our D-U-N-S number for certificate generation?',
        priority: 'medium',
        createdAt: 'Sep 25, 2026 · 10:00 AM',
        status: 'resolved',
        assignedTo: 'Mohit Rawat',
        response: {
          author: 'Mohit Rawat',
          role: 'Lead Mobile Architect',
          message: 'Hi Dr. Sen, thank you! We have accepted the invite and verified your certificates using your active Apple Developer Team ID. No further action needed on your side for the test builds.',
          respondedAt: 'Sep 25, 2026 · 11:30 AM'
        }
      }
    ]
  },
  {
    id: 'prj-omniglobal-2026',
    code: 'TS-2026-OMNI',
    name: 'OmniGlobal Headless Commerce & B2B Distributor Portal',
    clientName: 'R. K. Mittal',
    clientCompany: 'OmniGlobal Industrial Supplies',
    serviceCategory: 'Website Design & Full-Stack Development',
    status: 'In Active Development',
    overallProgress: 45,
    health: 'On Track',
    startDate: 'Sep 01, 2026',
    targetDeliveryDate: 'Dec 10, 2026',
    currentSprint: 'Sprint 3 of 6',
    totalSprints: 6,
    completedTasksInSprint: 14,
    totalTasksInSprint: 30,
    nextMilestone: 'ERP Catalog Sync & Custom Wholesale Pricing Tier Engine',
    nextMilestoneDate: 'Oct 22, 2026',
    stagingUrl: 'https://preview-omniglobal.techsakha-dev.internal',
    repoAccess: 'github.com/techsakha-org/omniglobal-storefront (Private)',
    figmaUrl: 'figma.com/file/techsakha-omniglobal-b2b',
    leadArchitect: {
      name: 'Rohan Sharma',
      role: 'Principal Cloud Architect',
      email: 'rohan.sharma@techsakha.com',
      phone: '+91 75997 00022',
      availability: 'Mon - Fri, 9:30 AM - 6:30 PM IST'
    },
    projectManager: {
      name: 'Priya Mehra',
      role: 'Senior Technical PM',
      email: 'priya.m@techsakha.com',
      phone: '+91 75997 00033',
      availability: 'Mon - Sat, 9:00 AM - 7:00 PM IST'
    },
    milestones: [
      {
        id: 'ms-o1',
        title: 'UI/UX Wireframing, Catalog Taxonomy & Design Tokens',
        phase: 'Phase 1: Design & Specs',
        status: 'completed',
        progress: 100,
        startDate: 'Sep 01, 2026',
        targetDate: 'Sep 18, 2026',
        deliverables: [
          'High-conversion B2B wholesale product card and multi-variant matrix',
          'Quick Bulk-Order CSV upload interface prototype',
          'Design tokens export for Next.js Tailwind engine'
        ],
        notes: 'Figma prototypes approved by OmniGlobal board on Sep 18.'
      },
      {
        id: 'ms-o2',
        title: 'Headless Next.js Storefront & Instant Search Index',
        phase: 'Phase 2: Storefront Core',
        status: 'completed',
        progress: 100,
        startDate: 'Sep 19, 2026',
        targetDate: 'Oct 04, 2026',
        deliverables: [
          'Next.js App Router storefront with server-side rendered catalog pages',
          'Algolia instant search index with typo tolerance and category facets',
          'Google Lighthouse performance audit score of 98/100 on desktop'
        ],
        notes: 'Achieved 32ms search query response times across 40,000 SKUs.'
      },
      {
        id: 'ms-o3',
        title: 'SAP / Tally ERP Inventory & Wholesale Pricing Tiers',
        phase: 'Phase 3: ERP Integration',
        status: 'in-progress',
        progress: 40,
        startDate: 'Oct 05, 2026',
        targetDate: 'Oct 22, 2026',
        deliverables: [
          'Automated 15-minute scheduled inventory delta sync from warehouse ERP',
          'Tiered customer credit limits and custom contract discount matrices',
          'Tax invoice PDF generator with digital signature'
        ],
        notes: 'Currently mapping ERP product category fields to Postgres schema.'
      },
      {
        id: 'ms-o4',
        title: 'Payment Gateway, Credit Terms & GST E-Invoicing',
        phase: 'Phase 4: Checkout & Billing',
        status: 'upcoming',
        progress: 0,
        startDate: 'Oct 23, 2026',
        targetDate: 'Nov 12, 2026',
        deliverables: [
          'Razorpay corporate banking and NEFT/RTGS virtual account matching',
          '30-day revolving credit line checkout with digital promissory note',
          'GST E-invoice IRN generation upon dispatch'
        ],
        notes: 'Scheduled for Sprint 4.'
      },
      {
        id: 'ms-o5',
        title: 'High-Concurrence Load Test & Go-Live Cutover',
        phase: 'Phase 5: Launch',
        status: 'upcoming',
        progress: 0,
        startDate: 'Nov 13, 2026',
        targetDate: 'Dec 10, 2026',
        deliverables: [
          'Automated headless browser load testing with 2,000 concurrent cart checkouts',
          'SEO 301 redirect map migration from legacy website',
          'DNS propagation & production launch on Vercel Enterprise'
        ],
        notes: 'On track for December 10, 2026 go-live.'
      }
    ],
    documents: [
      {
        id: 'doc-omni-sow',
        title: 'Headless B2B Commerce Scope of Work & Deliverables SOW',
        category: 'SOW & Contracts',
        fileType: 'pdf',
        fileSize: '3.6 MB',
        version: 'v1.2',
        updatedDate: 'Sep 01, 2026',
        author: 'TechSakha Operations Desk',
        authorRole: 'Operations Team',
        summary: 'Commercial agreement outlining wholesale catalog, ERP sync, and payment integration schedules.',
        downloadUrl: '#download-omni-sow',
        thumbnailType: 'pdf',
        thumbnailBadge: 'B2B SOW Contract · 2 Pages',
        pdfPages: [
          {
            pageNumber: 1,
            title: 'Scope of Work: OmniGlobal Headless Storefront & B2B Portal',
            subtitle: 'Contract Ref: TS-OMNI-SOW-2026 · Effective Date: September 01, 2026',
            content: 'Under this agreement, Menace TechSakha Services Pvt. Ltd. will architect and deliver a high-speed headless Next.js ecommerce storefront and wholesale buyer portal for OmniGlobal Industrial Supplies, integrating live ERP inventory synchronization, tiered distributor credit terms, and sub-second Algolia search.',
            keyPoints: [
              'Headless Next.js App Router Storefront with 95+ Core Web Vitals guarantee',
              'Algolia Instant Search across 40,000 industrial SKUs',
              'Automated 15-minute scheduled inventory delta sync from warehouse ERP'
            ],
            footerNote: 'Page 1 of 2 · Executed B2B Commerce Agreement · TechSakha Operations'
          },
          {
            pageNumber: 2,
            title: 'Milestone Commercial Schedule & Delivery Sign-Off',
            subtitle: 'Phase Milestone Commitments',
            content: 'Deliverables are grouped into five bi-weekly sprints, culminating in enterprise load-testing and Black Friday readiness verification before production DNS cutover.',
            keyPoints: [
              'Target Go-Live: December 10, 2026',
              'Payment Schedule: 4 milestone disbursements tied to verified UAT sign-off',
              'Signatories: R. K. Mittal (Managing Director, OmniGlobal) & TechSakha Operations Lead'
            ],
            footerNote: 'Page 2 of 2 · Formally Approved'
          }
        ]
      },
      {
        id: 'doc-omni-arch',
        title: 'Next.js & GraphQL Data Flow Architecture Blueprint',
        category: 'Architecture & Tech Specs',
        fileType: 'doc',
        fileSize: '4.8 MB',
        version: 'v1.1',
        updatedDate: 'Sep 14, 2026',
        author: 'Rohan Sharma',
        authorRole: 'Principal Cloud Architect',
        summary: 'Architectural documentation for sub-second page loads and multi-tenant warehouse stock synchronization.',
        downloadUrl: '#download-omni-arch',
        thumbnailType: 'code',
        thumbnailBadge: 'GraphQL Schema Blueprint',
        codeSnippet: {
          language: 'graphql',
          filename: 'catalog-schema.graphql',
          code: `# Headless B2B Product & Tiered Wholesale Pricing Schema
type Product {
  id: ID!
  sku: String!
  title: String!
  warehouseStock: [StockByLocation!]!
  pricingTiers(distributorTier: CustomerTier!): [TierPrice!]!
  technicalSpecs: JSON!
}

type StockByLocation {
  depotCode: String!
  availableUnits: Int!
  nextRestockDate: String
}

type TierPrice {
  minQuantity: Int!
  unitPriceINR: Float!
  gstRate: Float!
}`
        }
      },
      {
        id: 'doc-omni-figma',
        title: 'B2B Wholesale Portal Design System & Component Library',
        category: 'Design & Prototypes',
        fileType: 'figma',
        fileSize: '15.6 MB',
        version: 'v2.0',
        updatedDate: 'Sep 18, 2026',
        author: 'Aakash Verma',
        authorRole: 'Lead UI/UX Designer',
        summary: 'Complete Figma master file with wholesale ordering flows and mobile distributor views.',
        downloadUrl: '#download-omni-figma',
        thumbnailType: 'figma',
        thumbnailBadge: 'Wholesale Design Tokens · 52 Components',
        uiTokensPreview: {
          designSystemName: 'OmniGlobal B2B Wholesale Design Tokens v2.0',
          componentsCount: 52,
          colorPalette: [
            { name: 'Industrial Cobalt', hex: '#1d4ed8' },
            { name: 'Steel Slate', hex: '#334155' },
            { name: 'Machinery Amber', hex: '#d97706' },
            { name: 'In-Stock Emerald', hex: '#059669' },
            { name: 'Warehouse Gray', hex: '#f1f5f9' }
          ],
          typographyScale: [
            'Catalog Hero / 28px Inter Bold',
            'SKU Header / 16px Inter SemiBold',
            'Wholesale Table / 13px Tabular Figures',
            'Technical Spec / 12px Regular'
          ]
        }
      }
    ],
    activities: [
      {
        id: 'act-o1',
        timestamp: 'Yesterday at 5:00 PM',
        actor: 'Backend Team',
        action: 'Completed Algolia instant search indexing benchmark (<40ms latency)',
        type: 'test'
      },
      {
        id: 'act-o2',
        timestamp: 'Oct 02, 2026',
        actor: 'Priya Mehra',
        action: 'Held ERP schema mapping alignment meeting with OmniGlobal IT manager',
        type: 'meeting'
      }
    ],
    updateRequests: [
      {
        id: 'req-o1',
        projectId: 'prj-omniglobal-2026',
        requestType: 'scope_adjustment',
        subject: 'Request to support customer-specific volume pricing spreadsheets',
        description: 'Our Tier-1 distributors need custom pricing lists imported directly from Excel sheets. Can we confirm if the current schema supports this?',
        priority: 'high',
        createdAt: 'Oct 02, 2026 · 4:10 PM',
        status: 'in_review',
        assignedTo: 'Rohan Sharma',
        response: {
          author: 'Rohan Sharma',
          role: 'Principal Cloud Architect',
          message: 'Hi Mr. Mittal, yes! Our pricing engine schema was designed with customer-group overrides. We are currently implementing the CSV/XLSX bulk parser in Sprint 3.',
          respondedAt: 'Oct 03, 2026 · 10:15 AM'
        }
      }
    ]
  }
];
