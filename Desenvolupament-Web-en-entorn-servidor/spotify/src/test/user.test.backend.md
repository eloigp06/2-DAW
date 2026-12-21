Test Users:

GetAll:

curl --request GET \
  --url http://localhost:3000/users

Resultat esperat:
- Codi HTTP: 200 OK.
- Mostra tots els usuaris.

GetUserID:

curl --request GET \
  --url http://localhost:3000/users/{userId}

Resultat esperat:
- Codi HTTP: 200 OK per a un usuari existent.
- Codi HTTP: 404 Not Found per a un usuari inexistent.

DeleteUser:

curl --request DELETE \
  --url http://localhost:3000/users/{userId}

Resultat esperat:
- Codi HTTP: 204 No Content.
- S'eliminen l'usuari, les seves playlists, les relacions i l'historial.
- Els tracks i les dades d'altres usuaris es mantenen.

DeleteUser invalid:

curl --request DELETE \
  --url http://localhost:3000/users/{unknownUserId}

Resultat esperat:
- Codi HTTP: 404 Not Found.
- No s'eliminen altres dades.