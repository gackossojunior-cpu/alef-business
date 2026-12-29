const accessKey = 'VOTRE_CLE_WEB3FORMS'

export async function envoyer(champs: Record<string, string>) {
  const reponse = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ access_key: accessKey, from_name: 'Site ABS', ...champs }),
  })
  const resultat = await reponse.json()
  if (!reponse.ok || !resultat.success) throw new Error('Envoi impossible')
}