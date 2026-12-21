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


