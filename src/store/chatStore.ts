import { create } from 'zustand';

export type Message = {
  id: string;
  text: string;
  sender: 'customer' | 'staff';
  timestamp: string;
  read?: boolean;
};

export type Customer = {
  id: string;
  name: string;
  avatar?: string;
  device: string;
  issue: string;
  status: 'online' | 'offline';
};

interface ChatState {
  messages: Message[];
  isConnected: boolean;
  isReconnecting: boolean;
  isTyping: boolean;
  currentCustomer: Customer | null;
  isAuthenticated: boolean;
  userStatus: 'online' | 'away' | 'dnd';
  
  setConnected: (status: boolean) => void;
  setReconnecting: (status: boolean) => void;
  addMessage: (msg: Message) => void;
  setTyping: (status: boolean) => void;
  setCurrentCustomer: (customer: Customer | null) => void;
  login: () => void;
  logout: () => void;
  setUserStatus: (status: 'online' | 'away' | 'dnd') => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [
    {
      id: '1',
      text: 'Hi, my MacBook Pro screen is flickering. Can you help?',
      sender: 'customer',
      timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    },
    {
      id: '2',
      text: 'Hello! I can certainly help with that. Is it a constant flicker or only when moving the lid?',
      sender: 'staff',
      timestamp: new Date(Date.now() - 1000 * 60 * 4).toISOString(),
      read: true,
    }
  ],
  isConnected: true,
  isReconnecting: false,
  isTyping: false,
  isAuthenticated: true, // mock default true so dashboard works
  userStatus: 'online',
  currentCustomer: {
    id: 'c1',
    name: 'Alex Johnson',
    device: 'MacBook Pro 14" (2021)',
    issue: 'Screen flickering',
    status: 'online',
  },
  
  setConnected: (status) => set({ isConnected: status }),
  setReconnecting: (status) => set({ isReconnecting: status }),
  addMessage: (msg) => set((state) => ({ messages: [...state.messages, msg] })),
  setTyping: (status) => set({ isTyping: status }),
  setCurrentCustomer: (customer) => set({ currentCustomer: customer }),
  login: () => set({ isAuthenticated: true }),
  logout: () => set({ isAuthenticated: false }),
  setUserStatus: (status) => set({ userStatus: status }),
}));
