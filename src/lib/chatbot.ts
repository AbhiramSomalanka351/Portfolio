import { profile, about, skills, projects, experience, achievements } from '@/data/portfolio';

export interface ChatMessage {
  id: string;
  role: 'user' | 'bot';
  text: string;
  timestamp: number;
}

interface KnowledgeEntry {
  keywords: string[];
  response: string;
}

const knowledgeBase: KnowledgeEntry[] = [
  {
    keywords: ['who', 'about', 'tell me about', 'background', 'introduce', 'yourself', 'bio'],
    response: `${profile.name} is an ${profile.role} specializing in ${profile.specialization}. ${about.bio}`,
  },
  {
    keywords: ['education', 'degree', 'college', 'university', 'study', 'studying', 'academic', 'cgpa', 'score', 'grade'],
    response: `${profile.shortName} is pursuing a ${about.degree} at ${about.institution}, currently in 2nd Year with a ${about.score}.`,
  },
  {
    keywords: ['language', 'languages', 'speak', 'spoken'],
    response: `${profile.shortName} speaks ${about.languages.join(', ')}.`,
  },
  {
    keywords: ['interest', 'interests', 'hobby', 'hobbies', 'passion', 'free time'],
    response: `Personal interests include ${about.interests.join(', ')}.`,
  },
  {
    keywords: ['focus', 'core', 'specializ', 'expertise', 'field'],
    response: `Core focus areas: ${about.coreFocus.join(', ')}.`,
  },
  {
    keywords: ['skill', 'skills', 'tech', 'technology', 'technologies', 'stack', 'know'],
    response: `Here are the key skills:\n\n• Programming & Web: ${skills.filter(s => s.category === 'Programming & Web').map(s => s.name).join(', ')}\n• AI & Machine Learning: ${skills.filter(s => s.category === 'AI & Machine Learning').map(s => s.name).join(', ')}\n• Creative & Design: ${skills.filter(s => s.category === 'Creative & Design').map(s => s.name).join(', ')}`,
  },
  {
    keywords: ['programming', 'coding', 'code', 'java', 'python', 'c ', 'javascript', 'html', 'mysql', 'web dev', 'web development'],
    response: `Programming & Web skills: ${skills.filter(s => s.category === 'Programming & Web').map(s => `${s.name} (${s.level}%)`).join(', ')}.`,
  },
  {
    keywords: ['machine learning', 'ml', 'ai', 'artificial intelligence', 'data analysis', 'predictive', 'model'],
    response: `AI & Machine Learning skills: ${skills.filter(s => s.category === 'AI & Machine Learning').map(s => `${s.name} (${s.level}%)`).join(', ')}.`,
  },
  {
    keywords: ['design', 'canva', 'creative', 'photo', 'video', 'editing', 'visual', 'poster'],
    response: `Creative & Design skills: ${skills.filter(s => s.category === 'Creative & Design').map(s => `${s.name} (${s.level}%)`).join(', ')}.`,
  },
  {
    keywords: ['project', 'projects', 'work', 'works', 'built', 'build', 'developed', 'portfolio work'],
    response: `Here are the featured projects:\n\n${projects.map(p => `• ${p.title} — ${p.category}\n  ${p.overview}`).join('\n\n')}\n\nAsk me about any specific project for more details!`,
  },
  {
    keywords: ['health', 'reminder', 'medication', 'elderly', 'medicine'],
    response: `Health Reminder App — ${projects[0].category}.\n\n${projects[0].details}\n\nTech Stack: ${projects[0].techStack.join(', ')}\n\nKey Highlights:\n${projects[0].highlights.map(h => `  • ${h}`).join('\n')}`,
  },
  {
    keywords: ['mental health', 'mental', 'well-being', 'wellbeing', 'predictor', 'wellness'],
    response: `Mental Health Predictor — ${projects[1].category}.\n\n${projects[1].details}\n\nTech Stack: ${projects[1].techStack.join(', ')}\n\nKey Highlights:\n${projects[1].highlights.map(h => `  • ${h}`).join('\n')}`,
  },
  {
    keywords: ['experience', 'work experience', 'leadership', 'role', 'roles', 'position', 'job', 'timeline'],
    response: `Here's the experience & leadership timeline:\n\n${experience.map(e => `• ${e.role}\n  ${e.org} (${e.period})\n  ${e.description}`).join('\n\n')}`,
  },
  {
    keywords: ['gdgoc', 'google developer', 'social media wing', 'associate'],
    response: `${experience[0].role} at ${experience[0].org} (${experience[0].period}).\n\n${experience[0].description}`,
  },
  {
    keywords: ['event coordinator', 'coordinator', 'engineer\'s day', 'engineers day', 'orientation', 'student leader'],
    response: `${experience[1].role} at ${experience[1].org} (${experience[1].period}).\n\n${experience[1].description}`,
  },
  {
    keywords: ['nss', 'social awareness', 'campaign', 'global warming', 'anti-drug', 'drug'],
    response: `${experience[2].role} at ${experience[2].org} (${experience[2].period}).\n\n${experience[2].description}`,
  },
  {
    keywords: ['achievement', 'achievements', 'award', 'awards', 'certification', 'certifications', 'accomplish', 'honor', 'prize'],
    response: `Here are the achievements & certifications:\n\n${achievements.map(a => `• ${a.title} (${a.metric})\n  ${a.org}\n  ${a.description}`).join('\n\n')}`,
  },
  {
    keywords: ['pixel', 'design competition', '2nd place', 'aikyam'],
    response: `${achievements[0].title} — ${achievements[0].org}.\n\n${achievements[0].description} (Rank: ${achievements[0].metric})`,
  },
  {
    keywords: ['gets', 'cefr', 'b2', 'english proficiency', 'language certification'],
    response: `${achievements[1].title} — ${achievements[1].org}.\n\n${achievements[1].description} (Level: ${achievements[1].metric})`,
  },
  {
    keywords: ['academic excellence', 'cash prize', 'semester 2', 'academic award'],
    response: `${achievements[2].title} — ${achievements[2].org}.\n\n${achievements[2].description} (${achievements[2].metric})`,
  },
  {
    keywords: ['contact', 'reach', 'email', 'mail', 'phone', 'call', 'location', 'where', 'address', 'get in touch', 'connect'],
    response: `Here's how to reach out:\n\n• Email: ${profile.email}\n• Phone: ${profile.phone}\n• Location: ${profile.location}\n• LinkedIn: ${profile.linkedin}`,
  },
  {
    keywords: ['linkedin', 'social media', 'profile'],
    response: `Connect on LinkedIn: ${profile.linkedin}`,
  },
  {
    keywords: ['email', 'mail', 'email address'],
    response: `Email: ${profile.email}`,
  },
  {
    keywords: ['phone', 'call', 'number', 'mobile', 'contact number'],
    response: `Phone: ${profile.phone}`,
  },
  {
    keywords: ['location', 'where', 'address', 'based', 'city', 'town', 'live'],
    response: `Location: ${profile.location}`,
  },
  {
    keywords: ['cv', 'resume', 'download cv', 'download resume'],
    response: `You can download the CV/resume by clicking the "Download CV" button in the navigation bar at the top of the page.`,
  },
  {
    keywords: ['hi', 'hello', 'hey', 'greetings', 'sup', 'yo', 'good morning', 'good evening', 'good afternoon'],
    response: `Hello! I'm Abhiram's AI assistant. I can tell you about his skills, projects, experience, achievements, and how to contact him. What would you like to know?`,
  },
  {
    keywords: ['help', 'what can you do', 'what do you do', 'options', 'menu', 'commands'],
    response: `I can answer questions about:\n\n• About & Education\n• Skills (programming, AI/ML, design)\n• Projects (Health Reminder App, Mental Health Predictor)\n• Experience & Leadership\n• Achievements & Certifications\n• Contact information\n\nJust ask me anything!`,
  },
  {
    keywords: ['thanks', 'thank you', 'thank', 'great', 'awesome', 'cool', 'nice', 'appreciate'],
    response: `You're welcome! Feel free to ask if you'd like to know anything else about Abhiram.`,
  },
  {
    keywords: ['bye', 'goodbye', 'see you', 'later', 'exit', 'close'],
    response: `Goodbye! Thanks for visiting Abhiram's portfolio. Feel free to reach out anytime!`,
  },
];

export function getBotResponse(input: string): string {
  const lower = input.toLowerCase().trim();

  let bestMatch: KnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of knowledgeBase) {
    for (const keyword of entry.keywords) {
      if (lower.includes(keyword)) {
        const score = keyword.length;
        if (score > bestScore) {
          bestScore = score;
          bestMatch = entry;
        }
      }
    }
  }

  if (bestMatch) return bestMatch.response;

  return `I'm not sure about that yet, but I can help with Abhiram's skills, projects, experience, achievements, or contact info. Try asking something like "What are his skills?" or "Tell me about his projects."`;
}

export const suggestedQuestions = [
  "Tell me about Abhiram",
  "What are his skills?",
  "Show me his projects",
  "What's his experience?",
  "How can I contact him?",
];
