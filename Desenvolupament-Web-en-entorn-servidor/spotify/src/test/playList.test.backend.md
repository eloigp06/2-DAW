PlayList:

curl --request GET \
  --url http://localhost:3000/playLists

Resultat esperat:
- Codi HTTP: 200 Created.
- Mostra totes les PlayLists.

Create PlayList:

```
curl --request POST \
  --url http://localhost:3000/playLists \
  --header 'Content-Type: application/json' \
  --data '	{
		"title": "SocJo",
		"user": "9ABFE5E0-3D0E-496E-BA03-626AB321C805"
	}'

Resultat esperat:
- Codi HTTP: 201 Created.
- La PlayList  s'afegeix correctament a la base de dades.

---

curl --request POST \
  --url http://localhost:3000/playLists \
  --header 'Content-Type: application/json' \
  --data '	{
		"title": "SocJo",
		"user": "ABFE5E0-3D0E-496E-BA03-626AB321C805"
	}'

Resultat esperat:
- Codi HTTP: 500 Internal server error.
- Missatge d'error descriptiu: "RequestError: Validation failed for parameter 'user_id'. Invalid GUID."
- La playList no s'afegeix a la base de dades.