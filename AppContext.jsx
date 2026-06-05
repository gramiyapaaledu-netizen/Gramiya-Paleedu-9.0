import { createContext, useContext, useReducer, useCallback } from 'react';
import { translations } from '../data/translations';
import { societies, members as mockMembers, milkCollectionRecords, users } from '../data/mockData';
const AppContext = createContext(null);
const initialState = {
  language: 'en',
  isAuthenticated: false,
  currentUser: null,
  currentSociety: null,
  members: mockMembers,
  selectedMember: null,
  milkRecords: milkCollectionRecords,
  societies: societies,
  sidebarCollapsed: false,
};
function appReducer(state, action) {
  switch (action.type) {
    case 'SET_LANGUAGE':
      return { ...state, language: action.payload };
    case 'LOGIN':
      return {
        ...state,
        isAuthenticated: true,
        currentUser: action.payload.user,
        currentSociety: action.payload.society,
      };
    case 'LOGOUT':
      return {
        ...state,
        isAuthenticated: false,
        currentUser: null,
        currentSociety: null,
        selectedMember: null,
      };
    case 'SELECT_MEMBER':
      return { ...state, selectedMember: action.payload };
    case 'UPDATE_MEMBER':
      return {
        ...state,
        members: state.members.map(m =>
          m.id === action.payload.id ? action.payload : m
        ),
        selectedMember: action.payload,
      };
    case 'ADD_MEMBER':
      return {
        ...state,
        members: [...state.members, action.payload],
      };
    case 'ADD_MILK_RECORD':
      return {
        ...state,
        milkRecords: [action.payload, ...state.milkRecords],
      };
    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarCollapsed: !state.sidebarCollapsed };
    default:
      return state;
  }
}
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const t = useCallback((key) => {
    return translations[state.language]?.[key] || translations['en']?.[key] || key;
  }, [state.language]);
  const toggleLanguage = useCallback(() => {
    dispatch({ type: 'SET_LANGUAGE', payload: state.language === 'en' ? 'ta' : 'en' });
  }, [state.language]);
  const login = useCallback((username, password, societyId) => {
    const user = users.find(u => u.username === username && u.password === password);
    const society = societies.find(s => s.id === societyId);
    if (user && society) {
      dispatch({ type: 'LOGIN', payload: { user, society } });
      return true;
    }
    return false;
  }, []);
  const logout = useCallback(() => {
    dispatch({ type: 'LOGOUT' });
  }, []);
  const selectMember = useCallback((member) => {
    dispatch({ type: 'SELECT_MEMBER', payload: member });
  }, []);
  const updateMember = useCallback((member) => {
    dispatch({ type: 'UPDATE_MEMBER', payload: member });
  }, []);
  const addMilkRecord = useCallback((record) => {
    dispatch({ type: 'ADD_MILK_RECORD', payload: { ...record, id: Date.now() } });
  }, []);
  const value = {
    ...state,
    t,
    toggleLanguage,
    login,
    logout,
    selectMember,
    updateMember,
    addMilkRecord,
    dispatch,
  };
  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}
export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
