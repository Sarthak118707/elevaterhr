export interface ServiceItem {
  title: string;
  description: string;
  bullets: string[];
  iconName: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  imagePath: string;
}

export interface TestimonialItem {
  id: string;
  studentName: string;
  course: string;
  text: string;
  date: string;
}

export interface EnquirySubmission {
  id: string;
  name: string;
  mobile: string;
  email: string;
  course: string;
  message: string;
  submittedAt: string;
}
