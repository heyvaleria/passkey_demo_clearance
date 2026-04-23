import { create, get } from "@github/webauthn-json"

export async function registerPasskey(csrfToken) {
  const options = await fetch("/passkeys/new").then(r => r.json())
  const credential = await create({ publicKey: options })
  await fetch("/passkeys", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-CSRF-Token": csrfToken },
    body: JSON.stringify({ ...credential, label: "My device" })
  })
}

export async function signInWithPasskey(csrfToken) {
  const options = await fetch("/passkey_authentication/new").then(r => r.json())
  const credential = await get({ publicKey: options })
  const result = await fetch("/passkey_authentication", {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-CSRF-Token": csrfToken },
    body: JSON.stringify(credential)
  }).then(r => r.json())
  window.location = result.redirect_to
}
