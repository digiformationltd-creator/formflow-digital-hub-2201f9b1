import * as React from 'npm:react@18.3.1'
import { Button, Section, Text } from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'
import { BrandEmail, Card, CardLine, SectionTitle, styles, SITE_NAME } from './_brand.tsx'

interface Props {
  customerName?: string
  service?: string
  packageName?: string
  price?: string
  orderRef?: string
  invoiceNumber?: string
  reason?: string
  dashboardUrl?: string
}

const OrderCancelledEmail = ({
  customerName,
  service,
  packageName,
  price,
  orderRef,
  invoiceNumber,
  reason,
  dashboardUrl,
}: Props) => (
  <BrandEmail
    preview={`Order cancelled${orderRef ? ` (${orderRef})` : ''} - ${service || SITE_NAME}`}
    greeting={customerName || 'Valued Client'}
    heading="Your order has been cancelled"
  >
    <Text style={styles.text}>
      This email confirms that your order with {SITE_NAME} has been cancelled. If you believe this was done in error or would like to restart your order, please reply to this email or contact our team on WhatsApp.
    </Text>

    <SectionTitle>Order Summary</SectionTitle>
    <Card>
      <CardLine label="Service" value={service} />
      <CardLine label="Package" value={packageName && packageName !== service ? packageName : undefined} />
      <CardLine label="Amount" value={price} />
      <CardLine label="Reference" value={orderRef} />
      <CardLine label="Invoice #" value={invoiceNumber} />
      <CardLine label="Status" value="Cancelled" />
      <CardLine label="Reason" value={reason} />
    </Card>

    <Section style={{ margin: '0 0 20px' }}>
      <Button href={dashboardUrl || 'https://www.digiformation.co.uk/dashboard'} style={styles.button}>
        View Client Portal
      </Button>
    </Section>

    <Text style={styles.muted}>
      If any payment was already completed for this order, please contact info@digiformation.co.uk with your order reference for assistance.
    </Text>
  </BrandEmail>
)

export const template = {
  component: OrderCancelledEmail,
  subject: (d: Props) => {
    const svc = d.service || 'Order'
    const ref = d.orderRef ? ` [${d.orderRef}]` : ''
    return `Order Cancelled - ${svc}${ref}`
  },
  displayName: 'Order cancelled (customer)',
  previewData: {
    customerName: 'Jane Doe',
    service: 'UK LTD Formation',
    packageName: 'Silver',
    price: '£170',
    orderRef: 'ORD-12345',
    invoiceNumber: 'INV-12345',
    reason: 'Cancelled at customer request',
  },
} satisfies TemplateEntry
