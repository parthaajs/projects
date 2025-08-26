import { RelationshipCategory } from './types';

export type Question = { id: string; text: string };

const parents: Question[] = [
	{ id: 'p1', text: 'Tell me about your first job.' },
	{ id: 'p2', text: 'What was your childhood home like?' },
	{ id: 'p3', text: 'How did you meet mom/dad?' },
	{ id: 'p4', text: 'What’s a family tradition you cherish?' },
];

const veterans: Question[] = [
	{ id: 'v1', text: 'What motivated you to serve?' },
	{ id: 'v2', text: 'Describe a day you’ll never forget while serving.' },
	{ id: 'v3', text: 'Who had the biggest impact on you during service?' },
	{ id: 'v4', text: 'How did service shape your life afterward?' },
];

const immigrants: Question[] = [
	{ id: 'i1', text: 'What do you remember about your journey here?' },
	{ id: 'i2', text: 'What do you miss most about your homeland?' },
	{ id: 'i3', text: 'What was the hardest part about starting over?' },
	{ id: 'i4', text: 'What traditions did you bring with you?' },
];

export const questionBank: Record<RelationshipCategory, Question[]> = {
	parents,
	veterans,
	immigrants,
};