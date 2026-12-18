export interface GETArtist {
    id: string
    name: string
    pseudonym: string | null
    country_id: string
}

export interface ArtistCreate {
    artist: string;
    realName: string;
    country: string;
}