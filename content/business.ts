import config from '../site.config.json' with { type: 'json' };

// The Jamstacks setup form rewrites these literals.
export const headline: string = "The Salt Orchard";
export const introduction = "A storm takes the sea wall, an orchard survives, and a mother and daughter have one winter to graft what is left.";
export const publicEmail = "letters@next-author-pages.jamstacks.net";
export const authorLocation: string = "Edinburgh, Scotland";
export const authorOccupation: string = "Novelist and essayist";
export const publisherName: string = "Lantern Row Press";
export const literaryAgent: string = "Imogen Hartley, Harrow & Finch Literary";
export const useDemoArtwork: boolean = true;

export const business = {
  name: config.name,
  description: config.description,
  jobTitle: authorOccupation,
  location: authorLocation,
  email: publicEmail,
  publisher: publisherName,
  agent: literaryAgent,
  enquiries: {
    usefulToInclude: [
      'Your name and organisation',
      'The event or publication, date and town',
      'Audience size and format (reading, panel, workshop or online)',
      'Your deadline for press requests',
    ],
  },
};
