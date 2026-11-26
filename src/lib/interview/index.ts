import { set1 } from "./set1";
import { set2 } from "./set2";
import { set3 } from "./set3";
import { set4 } from "./set4";

export type { InterviewTopic } from "./types";

export const topics = [...set1, ...set2, ...set3, ...set4];
export const topicBySlug = (slug: string) => topics.find((t) => t.slug === slug);
export const interviewUpdated = "2026-11-26";
export const totalQuestions = topics.reduce((n, t) => n + t.qa.length, 0);
