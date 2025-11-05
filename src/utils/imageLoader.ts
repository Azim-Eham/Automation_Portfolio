// Import all project images
import outreachImg from '../images/outreach.png';
import emailScraperImg from '../images/email_scraper.png';
import invoiceImg from '../images/invoice.png';
import socialMediaImg from '../images/social_media.png';
import ragImg from '../images/rag.png';
import landingPageImg from '../images/landing_page.png';

// Image mapping object
export const imageMap: Record<string, string> = {
  'outreach.png': outreachImg,
  'email_scraper.png': emailScraperImg,
  'invoice.png': invoiceImg,
  'social_media.png': socialMediaImg,
  'rag.png': ragImg,
  'landing_page.png': landingPageImg,
};

// Function to get the correct image URL
export function getProjectImage(imageName: string): string {
  return imageMap[imageName] || '';
}