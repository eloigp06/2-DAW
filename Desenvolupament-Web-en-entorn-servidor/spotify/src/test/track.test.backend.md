Test Tracks:

GetAll:

```
curl --request GET \
  --url http://localhost:3000/tracks
```

Resultat esperat:
- Codi HTTP: 200 OK.
- Mostra tots els Tracks.

GetTrackID:

curl --request GET \
  --url http://localhost:3000/tracks/C3561D05-6B51-420C-AD5C-5D59038AE488

Resultat esperat:
- Codi HTTP: 200 OK.
- Mostra les dades de la canço demanada per ID.

GetTrackID Invalid:

curl --request GET \
  --url http://localhost:3000/tracks/C3561D05-6B51-420C-AD5C

Resultat esperat:
- Codi HTTP: 500 Internal Server error.
- Mostra un error indicant que la ID es invalida o no existeix "RequestError: Validation failed for parameter 'id'. Invalid GUID.".


createTrack:

curl --request POST \
  --url http://localhost:3000/tracks \
  --header 'Content-Type: application/json' \
  --data '{
	"title": "lluis",
	"artist": "73C0C7FC-CB1B-4C12-A272-983347244401",
	"duration": 69
}'

Resultat esperat:
- Codi HTTP: 201 created.
- Mostra el misatge de created i s'afegeix a la base de dades".

createTrack invalid:

curl --request POST \
  --url http://localhost:3000/tracks \
  --header 'Content-Type: application/json' \
  --data '{
	"title": "lluis",
	"artist": "",
	"duration": 69
}'

Resultat esperat:
- Codi HTTP: 400 Bad request.
- Mostra el misatge de Invalid data i no s'afegeix a la base de dades".

UpdateTrack:

curl --request PUT \
  --url http://localhost:3000/tracks/B15686EF-0F63-4859-B9FB-183E6D83D0C3 \
  --header 'Content-Type: application/json' \
  --data '{
	"title": "LOLO",
	"artist": "BF16ED73-ABF4-4ACF-BB01-C710B878A4A0",
	"duration": 80
}'

Resultat esperat:
- Codi HTTP: 200 OK.
- Mostra el misatge OK i s'aplica la modficacio a la base de dades".

UpdateTrack invalid:

curl --request PUT \
  --url http://localhost:3000/tracks/B15686EF-0F63-4859-B9FB-183E6D83D0C3 \
  --header 'Content-Type: application/json' \
  --data '{
	"title": "LOLO",
	"artist_id": "BF16ED73-ABF4-4ACF-BB01-C710B878A4A0",
	"duration": 80
}'

Resultat esperat:
- Codi HTTP: 400 OK.
- Mostra el misatge d'INVALID DATA i no s'aplica la modficacio a la base de dades".

deleteTrack:

curl --request DELETE \
  --url http://localhost:3000/tracks/D242CD5F-0D27-4F05-A99D-2795213C7BAD

Resultat esperat:
- Codi HTTP: 204 No content.
- Mostra el misatge d'ok i elimina el track, playList i playListTrack.

deleteTrack invalid:

curl --request DELETE \
  --url http://localhost:3000/tracks/D242CD5F-0D27-4F05-A99D-2795213C7BAD

Resultat esperat:
- Codi HTTP: 400 Bad request.
- Mostra el misatge de Invalid data i no s'afegeix a la base de dades".