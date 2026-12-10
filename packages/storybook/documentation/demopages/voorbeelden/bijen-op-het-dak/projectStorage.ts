export interface Project {
  naam: string;
  omschrijving: string;
  startdatum: string;
}

const STORAGE_KEY = 'bijen-op-het-dak-project';

export const getProject = (): Project | null => {
  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    return stored ? (JSON.parse(stored) as Project) : null;
  } catch {
    return null;
  }
};

export const saveProject = (project: Project): void => {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(project));
};

export interface ProjectDraft {
  naam: string;
  omschrijving: string;
  dag: string;
  maand: string;
  jaar: string;
}

const DRAFT_KEY = 'bijen-op-het-dak-project-draft';

export const getProjectDraft = (): ProjectDraft | null => {
  try {
    const stored = sessionStorage.getItem(DRAFT_KEY);
    return stored ? (JSON.parse(stored) as ProjectDraft) : null;
  } catch {
    return null;
  }
};

export const saveProjectDraft = (draft: ProjectDraft): void => {
  sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
};

export const clearProjectDraft = (): void => {
  sessionStorage.removeItem(DRAFT_KEY);
};
