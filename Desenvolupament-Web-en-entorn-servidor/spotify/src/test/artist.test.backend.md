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

GetID invalid:

curl --request GET \
  --url http://localhost:3000/artists/73C0C7FC-CB1B-4C12-A272-34244401

Resultat esperat:
- Codi HTTP: 500 internal Server error.
- Mostra el misatge d'error de la ID.

Create:

curl --request POST \
  --url http://localhost:3000/artists \
  --header 'Content-Type: application/json' \
  --data '{
	  "artist": " Pepe",
    "realName": "Pepe",
    "country": "D25292FB-C970-49A8-AC4A-1D3C056E6F09"
}

'

Resultat esperat:
- Codi HTTP: 200 OK.
- Mostra el misatge succes true.


Create invalid:

curl --request POST \
  --url http://localhost:3000/artists \
  --header 'Content-Type: application/json' \
  --data '{
	  "artist": " Pepe",
    "realName": "Pepe",
    "pais": "D25292FB-C970-49A8-AC4A-1D3C056E6F09"
}

'

Resultat esperat:
- Codi HTTP: 400 bad request.
- Mostra el misatge invalid data.

Update:

curl --request PUT \
  --url http://localhost:3000/artists/DE5E21C2-0AF9-4052-A762-A6FDB59F7780 \
  --header 'Content-Type: application/json' \
  --data '{
	  "artist": " Manolillo",
    "realName": "Pepe",
    "country": "D25292FB-C970-49A8-AC4A-1D3C056E6F09"
}'

Resultat esperat:
- Codi HTTP: 200 ok.
- Mostra el misatge succes true

Update invalid:

curl --request PUT \
  --url http://localhost:3000/artists/DE5E21C2-0AF9-4052-A762-A6FDB59F778 \
  --header 'Content-Type: application/json' \
  --data '{
	  "artist": " Manolillo",
    "realName": "Pepe",
    "country": "D25292FB-C970-49A8-AC4A-1D3C056E6F09"
}'

Resultat esperat:
- Codi HTTP: 500 internal Server error.
- Mostra el misatge d'error de la ID.

Delete:

curl --request DELETE \
  --url http://localhost:3000/artists/DE5E21C2-0AF9-4052-A762-A6FDB59F7780

Resultat esperat:
- Codi HTTP: 200 OK.
- Mostra el misatge succes truce code 200.

Delete invalid:

curl --request DELETE \
  --url http://localhost:3000/artists/DE5E21C2-0AF9-4052-A762-A6FDB59F7780

Resultat esperat:
- Codi HTTP: 404 Not Found.
- Mostra el misatge succes truce code 200.
