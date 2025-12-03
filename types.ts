export enum ExpertiseLevel {
  BEGINNER = 'Beginner',
  INTERMEDIATE = 'Intermediate',
  ADVANCED = 'Advanced',
}

export interface Task {
  id: string;
  description: string;
  expertise: ExpertiseLevel;
}

export interface PitchData {
  title: string;
  intro: string;
  rationale: string;
  methods: string;
  cautions: string;
  tasks: Task[];
}

export interface SlideProps {
  data: PitchData;
  isActive: boolean;
}