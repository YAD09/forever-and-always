
export interface ProposalDetails {
  partnerName: string;
  yourName: string;
  firstMetLocation: string;
  favoriteMemory: string;
  partnerQualities: string;
}

export enum AppState {
  WELCOME = 'WELCOME',
  SETUP = 'SETUP',
  GENERATING = 'GENERATING',
  REVEAL = 'REVEAL',
  QUESTION = 'QUESTION',
  CELEBRATION = 'CELEBRATION'
}

export interface GeneratedProposal {
  letter: string;
  poem: string;
  imageUrl?: string;
}
