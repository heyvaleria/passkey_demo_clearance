import "@hotwired/turbo-rails"
import "controllers"
import { registerPasskey, signInWithPasskey } from "passkeys"

window.registerPasskey = registerPasskey
window.signInWithPasskey = signInWithPasskey
