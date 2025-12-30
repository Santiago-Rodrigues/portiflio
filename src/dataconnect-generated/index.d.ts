import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, MutationRef, MutationPromise } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface CreateSkillData {
  skill_insert: Skill_Key;
}

export interface Education_Key {
  id: UUIDString;
  __typename?: 'Education_Key';
}

export interface Experience_Key {
  id: UUIDString;
  __typename?: 'Experience_Key';
}

export interface GetPortfolioData {
  portfolio?: {
    id: UUIDString;
    title: string;
    tagline?: string | null;
  } & Portfolio_Key;
}

export interface ListSkillsData {
  skills: ({
    id: UUIDString;
    name: string;
    proficiencyLevel?: string | null;
  } & Skill_Key)[];
}

export interface Portfolio_Key {
  id: UUIDString;
  __typename?: 'Portfolio_Key';
}

export interface ProjectMedia_Key {
  id: UUIDString;
  __typename?: 'ProjectMedia_Key';
}

export interface Project_Key {
  id: UUIDString;
  __typename?: 'Project_Key';
}

export interface Skill_Key {
  id: UUIDString;
  __typename?: 'Skill_Key';
}

export interface UpdateProjectData {
  project_update?: Project_Key | null;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

interface CreateSkillRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<CreateSkillData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<CreateSkillData, undefined>;
  operationName: string;
}
export const createSkillRef: CreateSkillRef;

export function createSkill(): MutationPromise<CreateSkillData, undefined>;
export function createSkill(dc: DataConnect): MutationPromise<CreateSkillData, undefined>;

interface ListSkillsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListSkillsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListSkillsData, undefined>;
  operationName: string;
}
export const listSkillsRef: ListSkillsRef;

export function listSkills(): QueryPromise<ListSkillsData, undefined>;
export function listSkills(dc: DataConnect): QueryPromise<ListSkillsData, undefined>;

interface UpdateProjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<UpdateProjectData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<UpdateProjectData, undefined>;
  operationName: string;
}
export const updateProjectRef: UpdateProjectRef;

export function updateProject(): MutationPromise<UpdateProjectData, undefined>;
export function updateProject(dc: DataConnect): MutationPromise<UpdateProjectData, undefined>;

interface GetPortfolioRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetPortfolioData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetPortfolioData, undefined>;
  operationName: string;
}
export const getPortfolioRef: GetPortfolioRef;

export function getPortfolio(): QueryPromise<GetPortfolioData, undefined>;
export function getPortfolio(dc: DataConnect): QueryPromise<GetPortfolioData, undefined>;

