Test Artist:

GetAll:

curl --request GET \
  --url http://localhost:3000/artists

Resultat esperat:
- Codi HTTP: 200 OK.
- Mostra tots els Artistas.

GetAll invalid:

curl --request GET \
  --url http://localhost:3000/artist

Resultat esperat:
- Codi HTTP: 404 OK.
- No mostra els Artistas.
