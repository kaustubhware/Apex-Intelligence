export type ClientKind = 'equipment' | 'software';

export interface ClientItem { id: string; name: string; work: string; kind: ClientKind; image?: string }

/** details: name, work and image. logos: equal boxes with the logo, or the name if there is none. */
export type ClientLayout = 'details' | 'logos';

export interface ClientData { layout: ClientLayout; items: ClientItem[] }

export const kindLabels: Record<ClientKind, string> = {
  equipment: 'Equipment supplied by Skyvolt',
  software: 'Software projects our team delivered as Apex Intelligence, our earlier name',
};

export const MAX_CLIENTS = 60;
