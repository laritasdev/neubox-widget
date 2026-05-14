const API_KEY = '6f897086c76602ede819e109eeeb0ff43f4b42212a80b4d48d3bf1fe6d6d8b40';

export async function subscribeNewsletter(email: string, source: string, apiUrl: string) {
    const formData = new URLSearchParams();

    formData.append('newsletter_user_email', email)
    formData.append('checkbox_accept', 'on')
    formData.append('checkbox_accept_mb', 'on')
    formData.append('source', source)

    const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            Accept: 'application/json',
            'X-Newsletter-Api-Key': API_KEY
        },
        body: formData
    })

    const data = await response.json();
    
    if (!response.ok || data.error) {
        throw new Error(data.message || 'Error al suscribirse');
    }

    return data;
}