Test PlayListTracks:

GetAll:

curl --request GET \
  --url http://localhost:3000/playListTracks

Resultat esperat:
- Codi HTTP: 200 OK.
- Mostra les relacions entre playlists i tracks.

GetByPlayList:

curl --request GET \
  --url http://localhost:3000/playListTracks/playlist/60AECAED-0037-46A2-B094-4B9E278B4E27

Resultat esperat:
- Codi HTTP: 200 OK.
- Mostra nomes els tracks associats a la playlist demanada.

