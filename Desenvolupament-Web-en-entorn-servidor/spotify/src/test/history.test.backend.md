Test History:

GetAll:

curl --request GET \
  --url http://localhost:3000/histories

Resultat esperat:
- Codi HTTP: 200 OK.
- Mostra tot l'historial.

Play i historial:

curl --request POST \
  --url http://localhost:3000/tracks/user/history \
  --header 'Content-Type: application/json' \
  --data '{
    "user": "9ABFE5E0-3D0E-496E-BA03-626AB321C805",
    "track": "D7E40FCD-44B2-4D2F-B13E-D6C0C41F8865"
}'

Resultat esperat:
- Codi HTTP: 201 Created.
- S'afegeix una entrada amb usuari, track i data.
- Repetir Play crea una nova entrada per al mateix track.





Dades d'historial invalides:

curl --request POST \
  --url http://localhost:3000/tracks/user/history \
  --header 'Content-Type: application/json' \
  --data '{
    "user": "",
    "track": "D7E40FCD-44B2-4D2F-B13E-D6C0C41F8865"
}'

Resultat esperat:
- Codi HTTP: 400 Bad Request.
- No s'afegeix cap entrada a l'historial.