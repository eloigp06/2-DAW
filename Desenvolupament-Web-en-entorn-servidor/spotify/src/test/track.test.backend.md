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