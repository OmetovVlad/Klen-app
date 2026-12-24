export default async function handler(req, res) {
    if (req.method === 'POST') {
        try {
            const API_URL = process.env.NEXT_PUBLIC_API_URL;
            const headers = {
                'Content-Type': 'application/json',
            };
            // Pass the visitor's address on, otherwise MODX/FormIt records the Next.js server as the sender IP
            const forwardedFor = req.headers['x-forwarded-for'] || req.socket?.remoteAddress;
            if (forwardedFor) {
                headers['X-Forwarded-For'] = String(forwardedFor);
            }
            const response = await fetch(`${API_URL}/api/mail`, {
                method: 'POST',
                headers,
                body: JSON.stringify(req.body),
            });

            if (!response.ok) {
                throw new Error('Ошибка при отправке данных на внешний API');
            }

            const responseData = await response.json();
            // MODX reports some failures (e.g. an exception while sending) as HTTP 200 with success: false
            if (!responseData || responseData.success !== true) {
                throw new Error('Заявка не отправлена');
            }
            res.status(200).json({ success: true, data: responseData });
        } catch (error) {
            console.error('Ошибка:', error);
            res.status(500).json({ success: false, message: error.message });
        }
    } else {
        res.status(405).json({ success: false, message: 'Метод не разрешен' });
    }
}
