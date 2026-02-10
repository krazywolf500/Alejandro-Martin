
export interface SurpriseMessage {
  title: string;
  body: string;
  signature: string;
}

export enum AppState {
  LOADING = 'LOADING',
  VALENTINE = 'VALENTINE',
  REVEAL = 'REVEAL'
}
