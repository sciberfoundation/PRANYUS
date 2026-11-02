export type ParticipationRoute = "volunteer" | "internship" | "partner" | "csr";
export type InquiryKind = ParticipationRoute;

export interface WorkArea {
  title: string;
  description: string;
  href: string;
}

export interface InquiryField {
  name: string;
  label: string;
  type: "text" | "email" | "tel" | "select" | "textarea";
  required?: boolean;
  options?: string[];
  placeholder?: string;
}

export interface InquiryFormDefinition {
  title: string;
  description: string;
  fields: InquiryField[];
}
