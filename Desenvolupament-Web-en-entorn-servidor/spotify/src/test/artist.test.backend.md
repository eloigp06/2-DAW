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
- Codi HTTP: 404 artist not found.
- No mostra els Artistas.

GetID:

curl --request GET \
  --url http://localhost:3000/artists/73C0C7FC-CB1B-4C12-A272-983347244401

Resultat esperat:
- Codi HTTP: 200 OK.
- No mostra els Artistas.

