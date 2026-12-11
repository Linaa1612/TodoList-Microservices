import fs from 'fs';

// Chargement de la clé publique au démarrage
const pem = fs.readFileSync('/etc/nginx/keys/public.pem', 'utf8');
const b64Key = pem.replace(/-----(BEGIN|END) PUBLIC KEY-----|\s+/g, '');
const binaryDer = Buffer.from(b64Key, 'base64');

let publicKeyPromise = crypto.subtle.importKey(
    'spki',
    binaryDer,
    { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
    false,
    ['verify']
);


async function validate(r) {
    const authHeader = r.headersIn['Authorization'];
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        r.return(401, JSON.stringify({ error: 'Token manquant' }));
        return;
    }

    const token = authHeader.slice(7);
    const parts = token.split('.');
    if (parts.length !== 3) {
        r.return(401, JSON.stringify({ error: 'Format de token invalide' }));
        return;
    }

    try {
        const publicKey = await publicKeyPromise;
        const data = new TextEncoder().encode(parts[0] + '.' + parts[1]);
        const signature = Buffer.from(parts[2], 'base64url');

        const isValid = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', publicKey, signature, data);
        if (!isValid) {
            r.return(401, JSON.stringify({ error: 'Signature JWT invalide' }));
            return;
        }

        // Vérifier l'expiration (exp)
        const payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString());
        if (payload.exp && Date.now() >= payload.exp * 1000) {
            r.return(401, JSON.stringify({ error: 'Token expiré' }));
            return;
        }

        // Token valide : on transmet l'ID utilisateur au service .NET via un header
        r.headersOut['X-User-Id'] = payload.username || payload.email || payload.sub || '';
        r.return(200);
    } catch (e) {
        r.return(401, JSON.stringify({ error: 'Erreur de vérification JWT' }));
    }
}

function getUserId(r) {
    const authHeader = r.headersIn['Authorization'];
    if (!authHeader || !authHeader.startsWith('Bearer ')) return '';
    try {
        const parts = authHeader.slice(7).split('.');
        const payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString());
        return payload.username || payload.email || payload.sub || '';
    } catch (e) {
        return '';
    }
}
export default { validate,getUserId };