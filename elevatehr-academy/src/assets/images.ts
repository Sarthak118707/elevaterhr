/// <reference types="vite/client" />

/**
 * ELEVATEHR ACADEMY - CENTRALIZED IMAGE ASSETS CONFIGURATION
 * -------------------------------------------------------------------------
 * Safe dynamic image resolution using Vite's glob import.
 * Prevents build errors on Vercel/Netlify if specific image filenames are missing in Git.
 * -------------------------------------------------------------------------
 */

interface ImageModule {
  default: string;
}

const imageModules = import.meta.glob<ImageModule>('./images/*.{jpg,jpeg,png,webp,svg}', { eager: true });

function getExistingImage(possibleFilenames: string[], fallbackUrl = ''): string {
  for (const filename of possibleFilenames) {
    const pathKey = `./images/${filename}`;
    const mod = imageModules[pathKey] as ImageModule | undefined;
    if (mod && mod.default) {
      return mod.default;
    }
  }
  // If none of the specific files exist in git, pick any available image module or fallback
  const allModules = Object.values(imageModules) as ImageModule[];
  const firstAvailable = allModules[0]?.default;
  return fallbackUrl || firstAvailable || '';
}

// Default SVG placeholders for safety if image folder is empty
const defaultFounderSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><rect width="400" height="400" fill="%230b1d3a"/><text x="50%" y="45%" dominant-baseline="middle" text-anchor="middle" fill="%23d4af37" font-size="24" font-family="sans-serif" font-weight="bold">Ashitkumar R. Badge</text><text x="50%" y="58%" dominant-baseline="middle" text-anchor="middle" fill="%23ffffff" font-size="16" font-family="sans-serif">Founder %26 Lead Trainer</text></svg>`;

// --- 2. EXPORT CENTRALIZED IMAGE OBJECT ---
export const ACADEMY_IMAGES = {
  /** Central Academy Logo */
  logo: getExistingImage(['logo.jpg']),

  /** Founder & Lead Trainer Profile Photo */
  trainerProfile: getExistingImage(
    ['founder_profile_portrait_1786267636226.jpg', 'founder.jpg', 'trainer_profile_1784211018929.jpg'],
    defaultFounderSvg
  ),

  /** Front office / Admissions Desk */
  receptionLobby: getExistingImage(['reception_lobby_1784210953156.jpg', 'reception.jpg']),

  /** Classrooms and interactive workshop rooms */
  classroomView: getExistingImage(['classroom_view_1784210964861.jpg', 'classroom.jpg']),

  /** Discussion and mock interview cabins */
  interviewCabin: getExistingImage(['interview_room_1784210977161.jpg', 'interview.jpg']),

  /** Silent study library cabins / abhyashika setup */
  studyLibrary: getExistingImage(['study_library_1784210992629.jpg', 'library.jpg']),

  /** Secondary seminar / classroom area */
  terraceSeminar: getExistingImage(['terrace_seminar_1784211006052.jpg', 'terrace.jpg', 'classroom_view_1784210964861.jpg', 'classroom.jpg']),
};

export default ACADEMY_IMAGES;

