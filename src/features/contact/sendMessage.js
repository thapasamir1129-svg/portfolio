// Web3Forms emails each message to the address its access key was made with. The key is meant to be public.
const KEY = import.meta.env.VITE_WEB3FORMS_KEY
export const formReady = Boolean(KEY)

export async function sendMessage({ website, ...message }) {
  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ access_key: KEY, from_name: 'Portfolio website', botcheck: website, ...message }),
    signal: AbortSignal.timeout(20_000),
  })
  const result = await response.json().catch(() => null)
  if (!response.ok || !result?.success) throw new Error('The message was not accepted.')
}
