Test Country:


GetAll:

curl --request GET \
  --url http://localhost:3000/countryes

Resultat esperat:
- Codi HTTP: 200 OK.
- Mostra tots els paisos.

GetAll invalid:

curl --request GET \
  --url http://localhost:3000/countryss

Resultat esperat:
- Codi HTTP: 404 artist not found.
- No mostra els paisos.

Create:

curl --request POST \
  --url http://localhost:3000/countryes \
  --header 'Content-Type: application/json' \
  --data '{
	"name": "Itali"
}'

Resultat esperat:
- Codi HTTP: 201 OK.
- Mostra el misatge de creat.