export type Participant = {
  name: string
  email: string
  phone?: string
  event_name: string
  event_date: string
  organizer: string
}

export type VerificationResult = {
  email: string
  flagged: boolean
  reason?: string
  suggestion?: string
}

export type DeliveryResult = {
  email: string
  channel: "email" | "whatsapp"
  status: "queued" | "delivered" | "bounced" | "failed" | "pending"
  detail?: string
}
