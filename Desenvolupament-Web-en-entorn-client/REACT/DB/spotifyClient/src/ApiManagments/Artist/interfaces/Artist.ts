export interface GETArtist {
    id: string
    name: string
    pseudonym: string | null
}

export interface ArtistCreate {
    artist: string;
    realName: string;
    country: string;
}