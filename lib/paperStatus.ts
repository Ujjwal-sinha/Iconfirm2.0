export const PAPER_STATUSES = [
  "DRAFT",
  "SUBMITTED",
  "UNDER_REVIEW",
  "REVISION_REQUIRED",
  "ACCEPTED",
  "REJECTED",
  "CAMERA_READY_PENDING",
  "CAMERA_READY_SUBMITTED",
  "REGISTERED",
  "PAYMENT_PENDING",
  "PAYMENT_VERIFIED",
  "CERTIFICATE_ISSUED",
] as const;

export type PaperStatus = (typeof PAPER_STATUSES)[number];

export const STATUS_LABEL: Record<
  string,
  { label: string; color: string }
> = {
  DRAFT: { label: "Draft", color: "text-gray-600 bg-gray-100" },
  SUBMITTED: { label: "Submitted", color: "text-blue-700 bg-blue-50" },
  UNDER_REVIEW: { label: "Under Review", color: "text-indigo-700 bg-indigo-50" },
  REVISION_REQUIRED: {
    label: "Revision Required",
    color: "text-amber-700 bg-amber-50",
  },
  ACCEPTED: { label: "Accepted", color: "text-green-700 bg-green-50" },
  REJECTED: { label: "Rejected", color: "text-red-700 bg-red-50" },
  CAMERA_READY_PENDING: {
    label: "Camera-Ready Pending",
    color: "text-purple-700 bg-purple-50",
  },
  CAMERA_READY_SUBMITTED: {
    label: "Camera-Ready Submitted",
    color: "text-purple-800 bg-purple-100",
  },
  REGISTERED: { label: "Registered", color: "text-teal-700 bg-teal-50" },
  PAYMENT_PENDING: {
    label: "Payment Pending",
    color: "text-orange-700 bg-orange-50",
  },
  PAYMENT_VERIFIED: {
    label: "Payment Verified",
    color: "text-green-800 bg-green-100",
  },
  CERTIFICATE_ISSUED: {
    label: "Certificate Issued",
    color: "text-emerald-800 bg-emerald-100",
  },
};

export const ADMIN_DECISION_ACTIONS = [
  { status: "UNDER_REVIEW", label: "Mark Under Review" },
  { status: "REVISION_REQUIRED", label: "Request Revision" },
  { status: "ACCEPTED", label: "Accept" },
  { status: "REJECTED", label: "Reject" },
] as const;
