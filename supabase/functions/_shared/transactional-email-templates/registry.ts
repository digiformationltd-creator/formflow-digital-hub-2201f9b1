/// <reference types="npm:@types/react@18.3.1" />
import * as React from 'npm:react@18.3.1'
import type { EmailTemplateData } from '../email-template-data.ts'

export interface TemplateEntry {
  component: React.ComponentType<EmailTemplateData>
  subject: string | ((data: EmailTemplateData) => string)
  to?: string
  displayName?: string
  previewData?: Partial<EmailTemplateData>
}

import { template as orderConfirmation } from './order-confirmation.tsx'
import { template as orderNotification } from './order-notification.tsx'
import { template as welcome } from './welcome.tsx'
import { template as orderCompleted } from './order-completed.tsx'
import { template as orderInProgress } from './order-in-progress.tsx'
import { template as orderCancelled } from './order-cancelled.tsx'
import { template as documentUploaded } from './document-uploaded.tsx'
import { template as ticketReceived } from './ticket-received.tsx'
import { template as addressRenewalReminder } from './address-renewal-reminder.tsx'
import { template as confirmationStatementReminder } from './confirmation-statement-reminder.tsx'
import { template as annualAccountsReminder } from './annual-accounts-reminder.tsx'
import { template as internalCompanyReminder } from './internal-company-reminder.tsx'
import { template as contactConfirmation } from './contact-confirmation.tsx'
import { template as ticketStatusUpdate } from './ticket-status-update.tsx'
import { template as marketingOutreach } from './marketing-outreach.tsx'



export const TEMPLATES: Record<string, TemplateEntry> = {
  'order-confirmation': orderConfirmation,
  'order-notification': orderNotification,
  'welcome': welcome,
  'order-completed': orderCompleted,
  'order-in-progress': orderInProgress,
  'order-cancelled': orderCancelled,
  'document-uploaded': documentUploaded,
  'ticket-received': ticketReceived,
  'address-renewal-reminder': addressRenewalReminder,
  'confirmation-statement-reminder': confirmationStatementReminder,
  'annual-accounts-reminder': annualAccountsReminder,
  'internal-company-reminder': internalCompanyReminder,
  'contact-confirmation': contactConfirmation,
  'ticket-status-update': ticketStatusUpdate,
  'marketing-outreach': marketingOutreach,
}
