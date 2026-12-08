export default async function handler(req, res) {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    if (req.method === "OPTIONS") return res.status(200).end();
    if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });

    const { id, zone } = req.query;

    if (!id || !zone) {
        return res.status(400).json({ success: false, error: "ID dan Zone wajib diisi" });
    }

    try {
        // TEMBAK API VERCEL BUATAN LU
        const apiUrl = `https://api-cek-id-ml.vercel.app/api/checkid?id=${id}&zone=${zone}`;
        
        const response = await fetch(apiUrl);
        const data = await response.json();

        // Cek respon sukses dari API lu
        if (data && data.success && data.username) {
            return res.status(200).json({ 
                success: true, 
                username: data.username, 
                userId: data.userId,
                zoneId: data.zoneId
            });
        } else {
            return res.status(404).json({ 
                success: false, 
                message: "ID tidak ditemukan atau tidak valid" 
            });
        }
    } catch (error) {
        return res.status(500).json({ success: false, error: "Gagal ngecek ID", message: error.message });
    }
}
