export type NodeType = 'skill' | 'career';

export interface Course {
  title: string;
  url: string;
}

export interface GraphNode {
  id: string;
  name: string;
  type: NodeType;
  group: number;
  val?: number; // node size
  description?: string;
  salary?: string; // for careers
  courses?: Course[]; // array of courses for skills
}

export interface GraphLink {
  source: string;
  target: string;
  value: number;
}

export interface GraphData {
  nodes: GraphNode[];
  links: GraphLink[];
}

export const initialData: GraphData = {
  nodes: [
    // --- Careers ---
    { id: 'c1', name: 'Product Manager', type: 'career', group: 1, val: 30, description: 'Guides the success of a product and leads the cross-functional team.' },
    { id: 'c2', name: 'UX Designer', type: 'career', group: 1, val: 30, description: 'Creates products that provide meaningful and relevant experiences to users.' },
    { id: 'c3', name: 'Data Scientist', type: 'career', group: 1, val: 30, description: 'Analyzes and interprets complex digital data to help businesses.' },
    { id: 'c4', name: 'Frontend Engineer', type: 'career', group: 1, val: 30, description: 'Implements web design through programming languages like HTML, CSS, and JavaScript.' },
    { id: 'c5', name: 'Generative Artist', type: 'career', group: 1, val: 30, description: 'Uses algorithms and code to create art.' },
    { id: 'c6', name: 'Backend Engineer', type: 'career', group: 1, val: 30, description: 'Builds and maintains the server-side logic and databases of web apps.' },
    { id: 'c7', name: 'DevOps Engineer', type: 'career', group: 1, val: 30, description: 'Unifies software development and IT operations for rapid deployment.' },
    { id: 'c8', name: 'Cybersecurity Analyst', type: 'career', group: 1, val: 30, description: 'Protects systems and networks from digital attacks.' },
    { id: 'c9', name: 'Game Developer', type: 'career', group: 1, val: 30, description: 'Creates video games using graphics rendering and game engines.' },
    { id: 'c10', name: 'Technical Writer', type: 'career', group: 1, val: 30, description: 'Produces instructional and technical documentation for products.' },
    // BRAND NEW CAREERS
    { id: 'c11', name: 'Cloud Architect', type: 'career', group: 1, val: 30, description: 'Oversees a company\'s cloud computing strategy, architecture, and deployment.' },
    { id: 'c12', name: 'Mobile App Developer', type: 'career', group: 1, val: 30, description: 'Designs and builds applications designed for mobile devices (iOS/Android).' },
    { id: 'c13', name: 'Blockchain Developer', type: 'career', group: 1, val: 30, description: 'Develops and implements architecture and solutions using blockchain technology.' },
    { id: 'c14', name: 'AI Research Scientist', type: 'career', group: 1, val: 30, description: 'Conducts research to advance the state of AI and deep learning paradigms.' },
    { id: 'c15', name: 'Full Stack Engineer', type: 'career', group: 1, val: 30, description: 'Develops both client software and server software fluently.' },

    // --- Skills ---
    { id: 's1', name: 'User Research', type: 'skill', group: 2, val: 15, courses: [{ title: 'Google UX Design Professional Certificate', url: 'https://coursera.org' }] },
    { id: 's2', name: 'Wireframing', type: 'skill', group: 2, val: 15, courses: [{ title: 'UX/UI Design Specialization', url: 'https://coursera.org' }, { title: 'Wireframing for Beginners', url: 'https://udemy.com' }] },
    { id: 's3', name: 'Prototyping', type: 'skill', group: 2, val: 15, courses: [{ title: 'Advance UX Prototyping', url: 'https://udacity.com' }] },
    { id: 's4', name: 'Agile Methodology', type: 'skill', group: 2, val: 15, courses: [{ title: 'Agile Crash Course', url: 'https://udemy.com' }, { title: 'Certified ScrumMaster Preparation', url: 'https://coursera.org' }] },
    { id: 's5', name: 'Data Analysis', type: 'skill', group: 2, val: 15, courses: [{ title: 'IBM Data Analyst Professional Certificate', url: 'https://coursera.org' }] },
    { id: 's6', name: 'Python', type: 'skill', group: 2, val: 15, courses: [{ title: '100 Days of Code: Python', url: 'https://udemy.com' }, { title: 'Python for Everybody', url: 'https://coursera.org' }] },
    { id: 's7', name: 'Machine Learning', type: 'skill', group: 2, val: 15, courses: [{ title: 'Machine Learning by Andrew Ng', url: 'https://coursera.org' }] },
    { id: 's8', name: 'JavaScript', type: 'skill', group: 2, val: 15, courses: [{ title: 'JavaScript - The Complete Guide', url: 'https://udemy.com' }] },
    { id: 's9', name: 'React', type: 'skill', group: 2, val: 15, courses: [{ title: 'React - The Complete Guide', url: 'https://udemy.com' }, { title: 'Advanced React Patterns', url: 'https://frontendmasters.com' }] },
    { id: 's10', name: 'CSS/HTML', type: 'skill', group: 2, val: 15, courses: [{ title: 'Build Responsive Real-World Websites', url: 'https://udemy.com' }] },
    { id: 's11', name: 'Sketching', type: 'skill', group: 2, val: 15, courses: [{ title: 'The Ultimate Drawing Course', url: 'https://udemy.com' }] },
    { id: 's12', name: 'Creative Coding', type: 'skill', group: 2, val: 15, courses: [{ title: 'Creative Coding with p5.js', url: 'https://skillshare.com' }] },
    { id: 's13', name: 'A/B Testing', type: 'skill', group: 2, val: 15, courses: [{ title: 'A/B Testing Mastery', url: 'https://udacity.com' }] },
    { id: 's14', name: 'Communication', type: 'skill', group: 2, val: 15, courses: [{ title: 'Effective Communication', url: 'https://coursera.org' }] },
    { id: 's15', name: 'Figma', type: 'skill', group: 2, val: 15, courses: [{ title: 'Learn Figma - UI/UX Design', url: 'https://udemy.com' }] },
    { id: 's16', name: 'SQL', type: 'skill', group: 2, val: 15, courses: [{ title: 'The Complete SQL Bootcamp', url: 'https://udemy.com' }] },
    { id: 's17', name: 'Node.js', type: 'skill', group: 2, val: 15, courses: [{ title: 'NodeJS - The Complete Guide', url: 'https://udemy.com' }] },
    { id: 's18', name: 'Docker', type: 'skill', group: 2, val: 15, courses: [{ title: 'Docker Mastery', url: 'https://udemy.com' }] },
    { id: 's19', name: 'AWS', type: 'skill', group: 2, val: 15, courses: [{ title: 'AWS Certified Solutions Architect', url: 'https://acloudguru.com' }] },
    { id: 's20', name: 'Network Protocol', type: 'skill', group: 2, val: 15, courses: [{ title: 'Computer Networking', url: 'https://coursera.org' }] },
    { id: 's21', name: 'C#', type: 'skill', group: 2, val: 15, courses: [{ title: 'C# 10 and .NET 6', url: 'https://udemy.com' }] },
    { id: 's22', name: 'Unity', type: 'skill', group: 2, val: 15, courses: [{ title: 'Complete C# Unity Game Developer', url: 'https://udemy.com' }] },
    { id: 's23', name: 'Technical Writing', type: 'skill', group: 2, val: 15, courses: [{ title: 'Technical Writing API Documentation', url: 'https://udemy.com' }] },
    { id: 's24', name: 'Cryptography', type: 'skill', group: 2, val: 15, courses: [{ title: 'Cryptography I', url: 'https://coursera.org' }] },
    { id: 's25', name: 'CI/CD', type: 'skill', group: 2, val: 15, courses: [{ title: 'Continuous Delivery & DevOps', url: 'https://coursera.org' }] },
    { id: 's26', name: 'Data Structures', type: 'skill', group: 2, val: 15, courses: [{ title: 'Data Structures and Algorithms', url: 'https://leetcode.com' }, { title: 'Algorithms, Part I', url: 'https://coursera.org' }] },
    
    // BRAND NEW SKILLS
    { id: 's27', name: 'Swift', type: 'skill', group: 2, val: 15, courses: [{ title: 'iOS App Development with Swift', url: 'https://coursera.org' }] },
    { id: 's28', name: 'Kotlin', type: 'skill', group: 2, val: 15, courses: [{ title: 'Android App Development Masterclass', url: 'https://udemy.com' }] },
    { id: 's29', name: 'Solidity', type: 'skill', group: 2, val: 15, courses: [{ title: 'Ethereum Smart Contract Programming', url: 'https://udemy.com' }] },
    { id: 's30', name: 'Deep Learning', type: 'skill', group: 2, val: 15, courses: [{ title: 'Deep Learning Specialization', url: 'https://coursera.org' }] },
    { id: 's31', name: 'NLP', type: 'skill', group: 2, val: 15, courses: [{ title: 'Natural Language Processing Specialization', url: 'https://coursera.org' }] },
    { id: 's32', name: 'GraphQL', type: 'skill', group: 2, val: 15, courses: [{ title: 'The Modern GraphQL Bootcamp', url: 'https://udemy.com' }] },
    { id: 's33', name: 'Kubernetes', type: 'skill', group: 2, val: 15, courses: [{ title: 'Kubernetes for the Absolute Beginners', url: 'https://udemy.com' }] },
    { id: 's34', name: 'TypeScript', type: 'skill', group: 2, val: 15, courses: [{ title: 'Understanding TypeScript', url: 'https://udemy.com' }] },
    { id: 's35', name: 'System Design', type: 'skill', group: 2, val: 15, courses: [{ title: 'Grokking the System Design Interview', url: 'https://designgurus.org' }] },
    { id: 's36', name: 'Terraform', type: 'skill', group: 2, val: 15, courses: [{ title: 'HashiCorp Certified: Terraform Associate', url: 'https://udemy.com' }] },
  ],
  links: [
    // Product Manager
    { source: 's1', target: 'c1', value: 8 },
    { source: 's4', target: 'c1', value: 10 },
    { source: 's5', target: 'c1', value: 6 },
    { source: 's13', target: 'c1', value: 7 },
    { source: 's14', target: 'c1', value: 9 },

    // UX Designer
    { source: 's1', target: 'c2', value: 10 },
    { source: 's2', target: 'c2', value: 9 },
    { source: 's3', target: 'c2', value: 9 },
    { source: 's11', target: 'c2', value: 7 },
    { source: 's15', target: 'c2', value: 10 },

    // Data Scientist
    { source: 's5', target: 'c3', value: 10 },
    { source: 's6', target: 'c3', value: 10 },
    { source: 's7', target: 'c3', value: 9 },
    { source: 's16', target: 'c3', value: 8 },
    { source: 's26', target: 'c3', value: 6 },

    // Frontend Engineer
    { source: 's8', target: 'c4', value: 10 },
    { source: 's9', target: 'c4', value: 9 },
    { source: 's10', target: 'c4', value: 10 },
    { source: 's34', target: 'c4', value: 8 },
    { source: 's15', target: 'c4', value: 4 },

    // Generative Artist
    { source: 's6', target: 'c5', value: 8 },
    { source: 's8', target: 'c5', value: 7 },
    { source: 's11', target: 'c5', value: 6 },
    { source: 's12', target: 'c5', value: 10 },
    { source: 's10', target: 'c5', value: 5 },
    
    // Backend Engineer
    { source: 's17', target: 'c6', value: 10 },
    { source: 's16', target: 'c6', value: 9 },
    { source: 's6', target: 'c6', value: 8 },
    { source: 's18', target: 'c6', value: 6 },
    { source: 's35', target: 'c6', value: 10 },

    // DevOps Engineer
    { source: 's18', target: 'c7', value: 10 },
    { source: 's19', target: 'c7', value: 10 },
    { source: 's33', target: 'c7', value: 10 },
    { source: 's36', target: 'c7', value: 9 },
    { source: 's25', target: 'c7', value: 8 },

    // Cybersecurity Analyst
    { source: 's20', target: 'c8', value: 10 },
    { source: 's24', target: 'c8', value: 10 },
    { source: 's19', target: 'c8', value: 5 },
    { source: 's6', target: 'c8', value: 7 },
    { source: 's14', target: 'c8', value: 5 },

    // Game Developer
    { source: 's21', target: 'c9', value: 10 },
    { source: 's22', target: 'c9', value: 10 },
    { source: 's26', target: 'c9', value: 8 },
    { source: 's11', target: 'c9', value: 3 },
    { source: 's12', target: 'c9', value: 6 },

    // Technical Writer
    { source: 's23', target: 'c10', value: 10 },
    { source: 's14', target: 'c10', value: 9 },
    { source: 's4', target: 'c10', value: 5 },
    { source: 's10', target: 'c10', value: 4 },
    { source: 's8', target: 'c10', value: 4 },

    // NEW LINKS -> Cloud Architect
    { source: 's19', target: 'c11', value: 10 },
    { source: 's35', target: 'c11', value: 10 },
    { source: 's33', target: 'c11', value: 9 },
    { source: 's36', target: 'c11', value: 8 },
    { source: 's20', target: 'c11', value: 7 },

    // NEW LINKS -> Mobile App Developer
    { source: 's27', target: 'c12', value: 10 },
    { source: 's28', target: 'c12', value: 10 },
    { source: 's15', target: 'c12', value: 5 },
    { source: 's4', target: 'c12', value: 4 },
    { source: 's26', target: 'c12', value: 6 },

    // NEW LINKS -> Blockchain Developer
    { source: 's29', target: 'c13', value: 10 },
    { source: 's24', target: 'c13', value: 10 },
    { source: 's26', target: 'c13', value: 8 },
    { source: 's17', target: 'c13', value: 6 },
    { source: 's35', target: 'c13', value: 7 },

    // NEW LINKS -> AI Research Scientist
    { source: 's6', target: 'c14', value: 10 },
    { source: 's7', target: 'c14', value: 10 },
    { source: 's30', target: 'c14', value: 10 },
    { source: 's31', target: 'c14', value: 9 },
    { source: 's5', target: 'c14', value: 7 },

    // NEW LINKS -> Full Stack Engineer
    { source: 's9', target: 'c15', value: 10 },
    { source: 's17', target: 'c15', value: 10 },
    { source: 's16', target: 'c15', value: 9 },
    { source: 's35', target: 'c15', value: 8 },
    { source: 's34', target: 'c15', value: 7 },

    // Extra cross-skill logic
    { source: 's8', target: 's17', value: 8 }, // JS <-> Node
    { source: 's17', target: 's8', value: 8 },
    { source: 's8', target: 's34', value: 10 }, // JS <-> TS
    { source: 's33', target: 's18', value: 9 }, // k8s <-> Docker
    { source: 's19', target: 's36', value: 9 }, // AWS <-> Terraform
    { source: 's12', target: 's22', value: 5 }, // CC <-> Unity
    { source: 's7', target: 's30', value: 10 }, // ML <-> Deep Learning
  ]
};
