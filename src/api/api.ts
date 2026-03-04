export async function fetchData<T>(url: string): Promise<T> {


    const resp = await fetch(url, { credentials: 'include' });
    if (!resp.ok) {
        throw new Error(`Ошибка HTTP: ${resp.status}`);
    }
    return await resp.json() as T;
}

export async function postData<TResponse>(url: string, data: FormData | Record<string, string> | string): Promise<TResponse> {
    // Преобразуем данные в URLSearchParams
    let body: URLSearchParams;

    if (data instanceof FormData) {
        body = new URLSearchParams(data as any);
    } else {
        body = new URLSearchParams(data);
    }

    const resp = await fetch(url, {
        credentials: 'include',
        method: 'POST',
        body: body,
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        }
    })

    const responseData = await resp.json()

    if (!resp.ok) {
        throw new Error(responseData.error || `Ошибка HTTP: ${resp.status}`);
    }
    return responseData as TResponse;
}

export async function deleteData<TResponse>(url: string, data: FormData | Record<string, string> | string): Promise<TResponse> {
    // Преобразуем данные в URLSearchParams
    let body: URLSearchParams;

    if (data instanceof FormData) {
        body = new URLSearchParams(data as any);
    } else {
        body = new URLSearchParams(data);
    }

    const resp = await fetch(url, {
        credentials: 'include',
        method: 'DELETE',
        body: body,
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        }
    })

    const responseData = await resp.json()

    if (!resp.ok) {
        throw new Error(responseData.error || `Ошибка HTTP: ${resp.status}`);
    }
    return responseData as TResponse;
}