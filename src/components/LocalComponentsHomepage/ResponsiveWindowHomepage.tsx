import React from 'react';
import ResponsiveWindow, { IndustryItem } from '@/components/ResponsiveWindow';

const PIXEL_LABS_PROJECTS: IndustryItem[] = [
  {
    id: 'pulsedeploy',
    title: 'PulseDeploy',
    description:
      'Built an automated CI/CD pipeline for a growing SaaS team — containerized deployments, infrastructure as code, and live monitoring that cut release time from days to minutes.',
    imageUrl:
      'https://plus.unsplash.com/premium_photo-1742710726634-18e31a278fc2?q=80&w=769&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  },
  {
    id: 'ledgerlens',
    title: 'LedgerLens',
    description:
      'A FinOps dashboard that gives finance and engineering teams clear visibility into cloud spend, with tagging, budget alerts, and automated cost-saving recommendations.',
    imageSrc: '/finops2.jpg',
  },
  {
    id: 'sagemind-ai',
    title: 'SageMind AI',
    description:
      'An AI assistant for support and operations teams that drafts replies, summarizes tickets, and routes escalations — backed by a full audit trail and guardrails.',
    imageSrc: '/artificialintelligence.jpg',
  },
  {
    id: 'atlas-managed-cloud',
    title: 'Atlas Managed Cloud',
    description:
      'Took over day-to-day management of a client’s cloud environment — security hardening, automated backups, disaster recovery, monitoring, and ongoing cost optimization.',
    imageUrl: 'https://www.goldenavenue.ae/wp-content/uploads/2022/02/1328841.jpg',
  },
  {
    id: 'officebridge',
    title: 'OfficeBridge',
    description:
      'Migrated and modernized Microsoft workloads — Windows Server, SQL Server, and Microsoft 365 — onto cloud infrastructure with minimal disruption to daily operations.',
    imageSrc: '/microsoft3.jpg',
  },
  {
    id: 'relay-migration',
    title: 'Relay Migration',
    description:
      'Moved a legacy billing platform to modern cloud hosting with a phased, zero-downtime cutover — then optimized the environment for faster, cheaper releases.',
    imageSrc: '/migration.jpg',
  },
];

export default function ResponsiveWindowHomepage() {
  return (
    <ResponsiveWindow
      items={PIXEL_LABS_PROJECTS}
      ColoredSectionTitle="Case"
      sectionTitle="Studies"
      accentColor="text-fuchsia-500"
    />
  );
}