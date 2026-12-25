export type Tool = {
  name: string;
  /** What it is used for, in plain words. No skill levels or ratings. */
  use: string;
  /** Set to true only for tools you really use. Others stay hidden. */
  confirmed: boolean;
};

/**
 * The tools section on /about shows confirmed tools only, and stays hidden
 * while there are none. Add, edit or remove lines freely.
 */
const allTools: Tool[] = [
  { name: "Google Analytics", use: "Understanding how visitors use a website", confirmed: false },
  { name: "Google Search Console", use: "Checking how pages perform in Google Search", confirmed: false },
  { name: "Meta Ads Manager", use: "Running Facebook and Instagram campaigns", confirmed: false },
  { name: "Google Ads", use: "Running search and display campaigns", confirmed: false },
  { name: "Adobe Photoshop", use: "Editing images and building creatives", confirmed: false },
  { name: "Adobe Illustrator", use: "Drawing logos and vector artwork", confirmed: false },
  { name: "WordPress", use: "Building and updating websites", confirmed: false },
  { name: "Search and AI research platforms", use: "Studying what people search for and ask", confirmed: false },
];

export const tools = allTools.filter((tool) => tool.confirmed);
