
export interface QuestionnaireData {
  peopleCount: string;
  coffeeCount: string;
  priorities: string[];
  businessName: string;
  userName: string;
  email: string;
  phone?: string;
}

export enum FormStep {
  PEOPLE = 1,
  COFFEE = 2,
  PRIORITIES = 3,
  CONTACT = 4,
  SUCCESS = 5
}
