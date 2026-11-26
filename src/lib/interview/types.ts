export type InterviewTopic = {
  slug: string;
  name: string;
  category: string;
  intro: string;
  /** [scenario question, model answer] */
  qa: [string, string][];
};
