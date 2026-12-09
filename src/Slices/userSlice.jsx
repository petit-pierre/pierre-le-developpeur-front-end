import { createSlice } from "@reduxjs/toolkit";

const initialChatHisto = [
  {
    content:
      "Bonjour ! Je suis l'assistant IA de Pierre (cet échange lui est transmis par e-mail pour le suivi). Comment puis-je vous aider dans votre projet ?",
    contentEng:
      "Hello! I'm Pierre's AI assistant (this chat is sent to him by email for follow-up). How can I help you with your project?",
    sender: "pierre",
    blocks: [
      {
        type: "text",
        text: "Bonjour ! Comment puis-je vous aider dans votre projet ?",
      },
      {
        label: "un lien",
        url: "https://calendly.com/l-araignee/entretien-en-visio",
        sender: "pierre",
        type: "link",
      },
    ],
  },
];

export const userSlice = createSlice({
  name: "Token",
  initialState: {
    token: null,
    projects: [],
    translations: null,
    skills: [],
    tools: [],
    sliders: [],
    likes: null,
    language: "FR",
    contactMenu: false,
    chatbotMood: "normal",
    conversationId: null,
    chatHisto: initialChatHisto,
  },
  reducers: {
    setToken: (currentState, action) => {
      return { ...currentState, token: action.payload };
    },

    // --- PROJECTS ---
    setProjects: (currentState, action) => {
      return { ...currentState, projects: action.payload };
    },

    addProject: (currentState, action) => {
      if (Array.isArray(action.payload)) {
        return { ...currentState, projects: action.payload };
      }
      return {
        ...currentState,
        projects: [...currentState.projects, action.payload],
      };
    },

    updateProject: (currentState, action) => {
      if (Array.isArray(action.payload)) {
        return { ...currentState, projects: action.payload };
      }
      const updatedProjects = currentState.projects.map((project) =>
        project._id === action.payload._id
          ? { ...project, ...action.payload }
          : project,
      );
      return { ...currentState, projects: updatedProjects };
    },

    removeProject: (currentState, action) => {
      const filteredProjects = currentState.projects.filter(
        (project) => project._id !== action.payload,
      );
      return { ...currentState, projects: filteredProjects };
    },

    // --- TRANSLATIONS ---
    setTranslations: (currentState, action) => {
      return { ...currentState, translations: action.payload };
    },

    addTranslation: (currentState, action) => {
      if (Array.isArray(action.payload)) {
        return { ...currentState, translations: action.payload };
      }
      if (Array.isArray(currentState.translations)) {
        return {
          ...currentState,
          translations: [...currentState.translations, action.payload],
        };
      }
      return { ...currentState, translations: action.payload };
    },

    updateTranslation: (currentState, action) => {
      if (Array.isArray(action.payload)) {
        return { ...currentState, translations: action.payload };
      }
      if (Array.isArray(currentState.translations)) {
        const updatedTranslations = currentState.translations.map(
          (translation) =>
            translation._id === action.payload._id
              ? { ...translation, ...action.payload }
              : translation,
        );
        return { ...currentState, translations: updatedTranslations };
      }
      return {
        ...currentState,
        translations: {
          ...currentState.translations,
          ...action.payload,
        },
      };
    },

    removeTranslation: (currentState, action) => {
      if (Array.isArray(currentState.translations)) {
        const filteredTranslations = currentState.translations.filter(
          (translation) => translation._id !== action.payload,
        );
        return { ...currentState, translations: filteredTranslations };
      }
      return {
        ...currentState,
        translations:
          currentState.translations?._id === action.payload
            ? null
            : currentState.translations,
      };
    },

    // --- SKILLS ---
    setSkills: (currentState, action) => {
      return { ...currentState, skills: action.payload };
    },

    addSkill: (currentState, action) => {
      if (Array.isArray(action.payload)) {
        return { ...currentState, skills: action.payload };
      }
      return {
        ...currentState,
        skills: [...currentState.skills, action.payload],
      };
    },

    updateSkill: (currentState, action) => {
      if (Array.isArray(action.payload)) {
        return { ...currentState, skills: action.payload };
      }
      const updatedSkills = currentState.skills.map((skill) =>
        skill._id === action.payload._id
          ? { ...skill, ...action.payload }
          : skill,
      );
      return { ...currentState, skills: updatedSkills };
    },

    removeSkill: (currentState, action) => {
      const filteredSkills = currentState.skills.filter(
        (skill) => skill._id !== action.payload,
      );
      return { ...currentState, skills: filteredSkills };
    },

    // --- TOOLS ---
    setTools: (currentState, action) => {
      return { ...currentState, tools: action.payload };
    },

    addTool: (currentState, action) => {
      if (Array.isArray(action.payload)) {
        return { ...currentState, tools: action.payload };
      }
      return {
        ...currentState,
        tools: [...currentState.tools, action.payload],
      };
    },

    updateTool: (currentState, action) => {
      if (Array.isArray(action.payload)) {
        return { ...currentState, tools: action.payload };
      }
      const updatedTools = currentState.tools.map((tool) =>
        tool._id === action.payload._id ? { ...tool, ...action.payload } : tool,
      );
      return { ...currentState, tools: updatedTools };
    },

    removeTool: (currentState, action) => {
      const filteredTools = currentState.tools.filter(
        (tool) => tool._id !== action.payload,
      );
      return { ...currentState, tools: filteredTools };
    },

    // --- SLIDERS ---
    setSliders: (currentState, action) => {
      return { ...currentState, sliders: action.payload };
    },

    addSlider: (currentState, action) => {
      if (Array.isArray(action.payload)) {
        return { ...currentState, sliders: action.payload };
      }
      return {
        ...currentState,
        sliders: [...currentState.sliders, action.payload],
      };
    },

    updateSlider: (currentState, action) => {
      if (Array.isArray(action.payload)) {
        return { ...currentState, sliders: action.payload };
      }
      const updatedSliders = currentState.sliders.map((slider) =>
        slider._id === action.payload._id
          ? { ...slider, ...action.payload }
          : slider,
      );
      return { ...currentState, sliders: updatedSliders };
    },

    removeSlider: (currentState, action) => {
      const filteredSliders = currentState.sliders.filter(
        (slider) => slider._id !== action.payload,
      );
      return { ...currentState, sliders: filteredSliders };
    },

    // --- LIKES ---
    setLikes: (currentState, action) => {
      return { ...currentState, likes: action.payload };
    },

    addLike: (currentState, action) => {
      if (Array.isArray(action.payload)) {
        return { ...currentState, likes: action.payload };
      }
      return {
        ...currentState,
        likes: currentState.likes
          ? [...currentState.likes, action.payload]
          : [action.payload],
      };
    },

    updateLike: (currentState, action) => {
      const updatedLikes = currentState.likes
        ? currentState.likes.map((like) => {
            if (like._id === action.payload.id) {
              return { ...like, likes: action.payload.likes };
            }
            return like;
          })
        : [];

      return { ...currentState, likes: updatedLikes };
    },

    removeLike: (currentState, action) => {
      const filteredLikes = currentState.likes
        ? currentState.likes.filter((like) => like._id !== action.payload)
        : [];
      return { ...currentState, likes: filteredLikes };
    },

    // --- UI & CHATBOT ---
    setLanguage: (currentState, action) => {
      return { ...currentState, language: action.payload };
    },

    setContactMenu: (currentState, action) => {
      return { ...currentState, contactMenu: action.payload };
    },

    setChatbotMood: (currentState, action) => {
      return { ...currentState, chatbotMood: action.payload };
    },

    setConversationId: (currentState, action) => {
      return { ...currentState, conversationId: action.payload };
    },

    addChatMessage: (currentState, action) => {
      return {
        ...currentState,
        chatHisto: [...currentState.chatHisto, action.payload],
      };
    },

    resetChat: (currentState) => {
      return {
        ...currentState,
        conversationId: null,
        chatHisto: initialChatHisto,
      };
    },
  },
});
