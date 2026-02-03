
import { AppState } from '../types';
import { 
  APP_STORAGE_KEY, 
  INITIAL_PROFILE, 
  INITIAL_PROJECTS, 
  INITIAL_SOCIALS, 
  INITIAL_SKILLS, 
  INITIAL_SETTINGS, 
  INITIAL_ACTIVITIES,
  INITIAL_CV
} from '../constants';

export const getAppState = (): AppState => {
  const saved = localStorage.getItem(APP_STORAGE_KEY);
  if (!saved) {
    const initialState: AppState = {
      projects: INITIAL_PROJECTS,
      profile: INITIAL_PROFILE,
      socials: INITIAL_SOCIALS,
      skills: INITIAL_SKILLS,
      activities: INITIAL_ACTIVITIES,
      settings: INITIAL_SETTINGS,
      cvInfo: INITIAL_CV
    };
    saveAppState(initialState);
    return initialState;
  }
  return JSON.parse(saved);
};

export const saveAppState = (state: AppState) => {
  localStorage.setItem(APP_STORAGE_KEY, JSON.stringify(state));
};
