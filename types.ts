export type ViewState = 'home' | 'story' | 'tent' | 'campaign' | 'contact';
export type Language = 'ar' | 'en' | 'fr' | 'es' | 'de' | 'it';

export interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  options?: ChatOption[];
}

export interface ChatOption {
  label: string;
  action: () => void;
}

// Interfaces for structured data content
export interface Content {
  meta: {
    title: string;
    slogan: string;
    dir: 'rtl' | 'ltr';
  };
  landing: {
    intro: string;
    slogan: string;
    buttons: {
      story: string;
      tent: string;
      campaign: string;
      contact: string;
    };
    counters: {
      days: string;
      supporters: string;
      volunteers: string;
    };
  };
  footer: {
    privacy: string;
    legal: string;
  };
  story: {
    back: string;
    hero: {
      title: string;
      text: string;
    };
    manifesto: {
      title: string;
      text: string;
    };
    brothers: {
      title: string;
      items: Array<{ name: string; role: string; desc: string; img?: string }>;
    };
    mustafa: {
      title: string;
      subtitle: string;
      text: string;
    };
    cta: {
      title: string;
      text: string;
      actions: {
        advocacy: string;
        volunteer: string;
        donate: string;
      };
      signature: string;
    };
  };
  tent: {
    title: string;
    subtitle: string;
    back: string;
    sections: {
      docs: string;
      videos: string;
      blog: string;
    };
    items: {
      docs: Array<{ id: string; title: string; date: string; url: string }>;
      videos: Array<{ id: string; title: string; description: string; thumbnail: string }>;
      blog: Array<{ id: string; title: string; excerpt: string; date: string }>;
    };
  };
  advocacy: {
    back: string;
    nav: {
      petition: string;
      un: string;
      diplomatic: string;
      support: string;
    };
    petition: {
      title: string;
      counterLabel: string;
      form: {
        name: string;
        country: string;
        countries: string[];
        email: string;
        agree: string;
        submit: string;
      };
    };
    unMechanisms: {
      title: string;
      copyButton: string;
      items: Array<{ id: string; name: string; desc: string; template: string }>;
    };
    diplomatic: {
      title: string;
      columns: Array<{ title: string; button: string; template: string }>;
    };
    support: {
      title: string;
      donateBtn: string;
      volunteerBtn: string;
    };
  };
  contact: {
    title: string;
    subtitle: string;
    back: string;
    methods: {
      signal: { title: string; desc: string; note: string; action: string };
      email: { title: string; desc: string; address: string; action: string; openBtn: string };
      telegram: { title: string; desc: string; username: string; action: string };
      meeting: { title: string; desc: string; btn: string; note: string };
    };
    footer: string;
  };
  chatbot: {
    button: string;
    title: string;
    disclaimer: string;
    greeting: string;
    defaultReply: string;
    options: {
      who: string;
      legal: string;
      help: string;
      message: string;
    };
    answers: {
      who: string;
      legal: string;
      help: string;
      message: string;
    };
  };
}